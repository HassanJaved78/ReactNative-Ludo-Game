import { create } from 'zustand';

import { createInitialGameState } from '../game/gameConfig';
import { rollGameDice, getMovableTokens, playToken } from '../game/gameEngine';
import { advanceTurn, skipTurn as skipCurrentTurn } from '../game/turnLogic';
import {
  PLAYER_STARTS,
  MAIN_PATH,
  HOME_PATHS,
  SAFE_SPOTS,
  getPlayerPosition,
} from '../game/boardConfig';

import { playSound } from '../game/soundManager';

const getStepsForPosition = (color, position) => {
  if (
    !color ||
    !PLAYER_STARTS ||
    typeof PLAYER_STARTS[color] !== 'number' ||
    typeof position !== 'number'
  ) {
    return null;
  }

  return (position - PLAYER_STARTS[color] + 52) % 52;
};

const isSafeSpot = (color, steps) => {
  const position = getPlayerPosition(color, steps);

  if (!position) return false;

  return SAFE_SPOTS.some(
    spot => spot[0] === position[0] && spot[1] === position[1],
  );
};

const didCapturePawn = (previousPlayers, updatedPlayers, movingPlayerId) => {
  return updatedPlayers.some(updatedPlayer => {
    if (updatedPlayer.id === movingPlayerId) return false;

    const previousPlayer = previousPlayers.find(
      player => player.id === updatedPlayer.id,
    );

    if (!previousPlayer) return false;

    return updatedPlayer.tokens.some((token, index) => {
      const previousToken = previousPlayer.tokens[index];

      return previousToken && previousToken.steps !== -1 && token.steps === -1;
    });
  });
};

export const useGameStore = create((set, get) => ({
  gameState: createInitialGameState('4_players'),
  movableTokens: [],
  testResult: '',

  startGame: modeId => {
    playSound('start');

    set({
      gameState: createInitialGameState(modeId),
      movableTokens: [],
      testResult: '',
    });
  },

  rollDice: () => {
    const currentState = get().gameState;

    if (currentState.winner) return;

    const updatedState = rollGameDice(currentState);
    if (updatedState !== currentState) {
      playSound('dice');
    }
    const availableTokens = getMovableTokens(updatedState);

    set({
      gameState: updatedState,
      movableTokens: availableTokens,
      testResult: '',
    });

    if (availableTokens.length === 0) {
      setTimeout(() => {
        const latestState = get().gameState;

        if (
          latestState.isDiceRolled &&
          latestState.currentPlayerIndex === updatedState.currentPlayerIndex &&
          latestState.diceValue === updatedState.diceValue
        ) {
          const nextState = advanceTurn(latestState);

          set({
            gameState: nextState,
            movableTokens: [],
          });
        }
      }, 1500);
    }
  },

  skipTurn: () => {
    const currentState = get().gameState;

    if (!currentState || currentState.winner) return;

    const updatedState = skipCurrentTurn(currentState);

    set({
      gameState: updatedState,
      movableTokens: [],
      testResult: '',
    });
  },

  moveToken: tokenId => {
    const currentState = get().gameState;

    if (currentState.winner) return;

    const currentPlayer = currentState.players[currentState.currentPlayerIndex];

    if (!currentPlayer) return;

    const previousToken = currentPlayer.tokens.find(
      token => token.id === tokenId,
    );

    const updatedState = playToken(currentState, tokenId);

    // Invalid move: do not play a sound.
    if (updatedState === currentState) return;

    const updatedPlayer = updatedState.players.find(
      player => player.id === currentPlayer.id,
    );

    const updatedToken = updatedPlayer?.tokens.find(
      token => token.id === tokenId,
    );

    const captured = didCapturePawn(
      currentState.players,
      updatedState.players,
      currentPlayer.id,
    );

    const reachedSafeSpot =
      previousToken &&
      updatedToken &&
      !isSafeSpot(currentPlayer.color, previousToken.steps) &&
      isSafeSpot(currentPlayer.color, updatedToken.steps);

    // Play only the most important sound for this move.
    if (updatedState.winner && !currentState.winner) {
      playSound('win');
    } else if (captured) {
      playSound('capture');
    } else if (reachedSafeSpot) {
      playSound('safe');
    } else {
      playSound('move');
    }

    set({
      gameState: updatedState,
      movableTokens: getMovableTokens(updatedState),
      testResult: '',
    });
  },

  resetGame: () => {
    const modeId = get().gameState.modeId;
    playSound('start');

    set({
      gameState: createInitialGameState(modeId),
      movableTokens: [],
      testResult: '',
    });
  },

  // INSTANT GAME TESTS

  runTestScenario: scenario => {
    if (scenario === 'home_entry') {
      const colors = ['red', 'blue', 'yellow', 'green'];

      const results = colors.map(color => {
        const testPlayer = {
          id: color,
          color,
          team: null,
          tokens: Array.from({ length: 4 }, (_, index) => ({
            id: index,
            steps: index === 0 ? 50 : -1,
            isHome: index !== 0,
            isFinished: false,
          })),
        };

        const testState = {
          players: [testPlayer],
          currentPlayerIndex: 0,
          diceValue: 1,
          isDiceRolled: true,
          winner: null,
        };

        const finalState = playToken(testState, 0);

        const movedToken = finalState.players[0].tokens[0];

        const passed =
          movedToken.steps === 51 &&
          HOME_PATHS[color]?.[movedToken.steps - 51] !== undefined;

        return `${color.toUpperCase()}: ${passed ? 'PASS' : 'FAIL'}`;
      });

      set({
        testResult: `HOME ENTRY TEST\n${results.join('\n')}`,
      });

      return;
    }
    const originalState = get().gameState;

    if (!originalState || !Array.isArray(originalState.players)) {
      set({ testResult: 'Invalid game state.' });
      return;
    }

    const players = originalState.players.map(player => ({
      ...player,
      tokens: Array.isArray(player.tokens)
        ? player.tokens.map(token => ({ ...token }))
        : [],
    }));

    if (players.length === 0) {
      set({ testResult: 'No players available for testing.' });
      return;
    }

    const movingPlayer = players[0];

    if (
      !movingPlayer.color ||
      typeof PLAYER_STARTS?.[movingPlayer.color] !== 'number' ||
      movingPlayer.tokens.length < 4
    ) {
      set({ testResult: 'Invalid moving player data.' });
      return;
    }

    let opponent = null;
    let tokenId = 0;
    let expectedOpponentSteps = null;

    if (scenario === 'capture' || scenario === 'safe') {
      opponent = players.find(
        player =>
          player.id !== movingPlayer.id &&
          (movingPlayer.team == null ||
            player.team == null ||
            player.team !== movingPlayer.team),
      );

      if (!opponent) {
        set({ testResult: 'Test requires an opposing player.' });
        return;
      }

      if (
        !opponent.color ||
        typeof PLAYER_STARTS?.[opponent.color] !== 'number' ||
        opponent.tokens.length < 1
      ) {
        set({ testResult: 'Invalid opponent data.' });
        return;
      }

      const targetPosition = scenario === 'capture' ? 10 : 8;

      const movingPositionSteps = getStepsForPosition(
        movingPlayer.color,
        targetPosition,
      );

      expectedOpponentSteps = getStepsForPosition(
        opponent.color,
        targetPosition,
      );

      if (
        movingPositionSteps === null ||
        expectedOpponentSteps === null ||
        movingPositionSteps === 0
      ) {
        set({ testResult: 'Invalid test board positions.' });
        return;
      }

      movingPlayer.tokens[0] = {
        ...movingPlayer.tokens[0],
        steps: movingPositionSteps - 1,
        isHome: false,
        isFinished: false,
      };

      opponent.tokens[0] = {
        ...opponent.tokens[0],
        steps: expectedOpponentSteps,
        isHome: false,
        isFinished: false,
      };

      tokenId = movingPlayer.tokens[0].id;
    } else if (scenario === 'win') {
      players.forEach(player => {
        const belongsToWinningSide =
          movingPlayer.team == null
            ? player.id === movingPlayer.id
            : player.team === movingPlayer.team;

        if (belongsToWinningSide) {
          player.tokens = player.tokens.map(token => ({
            ...token,
            steps: 56,
            isHome: false,
            isFinished: true,
          }));
        }
      });

      if (scenario === 'home_entry') {
        const testedPlayer = finalState.players.find(
          player => player.id === movingPlayer.id,
        );

        const testedToken = testedPlayer?.tokens.find(
          token => token.id === tokenId,
        );

        result =
          testedToken?.steps === 52
            ? 'PASS: Pawn entered its home lane correctly.'
            : `FAIL: Expected step 52, got ${testedToken?.steps}.`;
      }

      movingPlayer.tokens[3] = {
        ...movingPlayer.tokens[3],
        steps: 55,
        isHome: false,
        isFinished: false,
      };

      tokenId = movingPlayer.tokens[3].id;
    } else if (scenario === 'home_entry') {
      // Put the first pawn one step before its home lane.
      movingPlayer.tokens[0] = {
        ...movingPlayer.tokens[0],
        steps: 51,
        isHome: false,
        isFinished: false,
      };

      tokenId = movingPlayer.tokens[0].id;
    } else {
      set({ testResult: 'Unknown test scenario.' });
      return;
    }

    const testState = {
      ...originalState,
      players,
      currentPlayerIndex: 0,
      diceValue: 1,
      isDiceRolled: true,
      winner: null,
    };

    const finalState = playToken(testState, tokenId);

    let result = '';

    if (scenario === 'capture') {
      const capturedPlayer = finalState.players.find(
        player => player.id === opponent.id,
      );

      result =
        capturedPlayer?.tokens[0]?.steps === -1
          ? 'PASS: Opponent pawn was captured and returned to base.'
          : 'FAIL: Opponent pawn was not captured.';
    }

    if (scenario === 'safe') {
      const safePlayer = finalState.players.find(
        player => player.id === opponent.id,
      );

      result =
        safePlayer?.tokens[0]?.steps === expectedOpponentSteps
          ? 'PASS: Both pawns remained on the safe square.'
          : 'FAIL: Safe-square capture behavior is incorrect.';
    }

    if (scenario === 'win') {
      result = finalState.winner
        ? `PASS: Winning logic works! ${finalState.winner.type.toUpperCase()} victory detected.`
        : 'FAIL: Winner was not detected.';
    }

    set({
      gameState: finalState,
      movableTokens: getMovableTokens(finalState),
      testResult: result,
    });
  },
}));
