import { GAME_MODES, getGameMode } from './gameModes';

export const PLAYER_COLORS = ['red', 'blue', 'yellow', 'green'];

export const createInitialTokens = () => {
  return Array.from({ length: 4 }, (_, index) => ({
    id: index,
    steps: -1,
    isHome: true,
    isFinished: false,
  }));
};

export const createInitialPlayers = (modeId = '4_players') => {
  const mode = getGameMode(modeId);

  return mode.players.map(color => ({
    id: color,
    color,
    seat: PLAYER_COLORS.indexOf(color),
    team: mode.teams ? mode.teams[color] : null,
    tokens: createInitialTokens(),
  }));
};

export const createInitialGameState = (modeId = '4_players') => {
  const mode = getGameMode(modeId);

  return {
    modeId: mode.id,
    players: createInitialPlayers(modeId),
    currentPlayerIndex: 0,
    diceValue: null,
    isDiceRolled: false,
    winner: null,
  };
};
