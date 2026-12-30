import { rollDice, canTokenMove } from './dice';
import { moveToken as updateToken } from './movement';
import { getCapturedTokens, resetCapturedTokens } from './capture';
import { advanceTurn } from './turnLogic';
import { getWinner } from './winLogic';

export const rollGameDice = gameState => {
  if (gameState.isDiceRolled || gameState.winner) {
    return gameState;
  }

  return {
    ...gameState,
    diceValue: rollDice(),
    isDiceRolled: true,
  };
};

export const getMovableTokens = gameState => {
  if (!gameState.isDiceRolled || gameState.winner) {
    return [];
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  if (!currentPlayer) return [];

  return currentPlayer.tokens
    .filter(token => canTokenMove(token, gameState.diceValue))
    .map(token => token.id);
};

export const playToken = (gameState, tokenId) => {
  if (!gameState.isDiceRolled || gameState.winner) {
    return gameState;
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  if (!currentPlayer) return gameState;

  const selectedToken = currentPlayer.tokens.find(
    token => token.id === tokenId,
  );

  if (!selectedToken || !canTokenMove(selectedToken, gameState.diceValue)) {
    return gameState;
  }

  const movedToken = updateToken(selectedToken, gameState.diceValue);
  console.log('MOVEMENT DEBUG:', {
    color: currentPlayer.color,
    previousSteps: selectedToken.steps,
    diceValue: gameState.diceValue,
    newSteps: movedToken.steps,
  });

  let updatedPlayers = gameState.players.map(player => {
    if (player.id !== currentPlayer.id) return player;

    return {
      ...player,
      tokens: player.tokens.map(token =>
        token.id === tokenId ? movedToken : token,
      ),
    };
  });

  const capturedTokens = getCapturedTokens(
    updatedPlayers,
    currentPlayer.id,
    movedToken.steps,
  );

  updatedPlayers = resetCapturedTokens(updatedPlayers, capturedTokens);

  const winner = getWinner(updatedPlayers);

  const updatedState = {
    ...gameState,
    players: updatedPlayers,
    winner,
  };

  if (winner) {
    return {
      ...updatedState,
      isDiceRolled: false,
      diceValue: null,
    };
  }

  // A capture or a six gives another turn.
  if (capturedTokens.length > 0 || gameState.diceValue === 6) {
    return {
      ...updatedState,
      isDiceRolled: false,
      diceValue: null,
    };
  }

  return advanceTurn(updatedState);
};
