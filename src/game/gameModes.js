export const GAME_MODES = {
  TWO_PLAYERS: {
    id: '2_players',
    name: '2 Players',
    players: ['red', 'yellow'],
    teams: null,
  },

  THREE_PLAYERS: {
    id: '3_players',
    name: '3 Players',
    players: ['red', 'blue', 'yellow'],
    teams: null,
  },

  FOUR_PLAYERS: {
    id: '4_players',
    name: '4 Players',
    players: ['red', 'blue', 'yellow', 'green'],
    teams: null,
  },

  ONE_VS_TWO: {
    id: '1vs2',
    name: '1 vs 2',
    players: ['red', 'blue', 'yellow'],
    teams: {
      red: 'team1',
      blue: 'team2',
      yellow: 'team2',
    },
  },

  ONE_VS_THREE: {
    id: '1vs3',
    name: '1 vs 3',
    players: ['red', 'blue', 'yellow', 'green'],
    teams: {
      red: 'team1',
      blue: 'team2',
      yellow: 'team2',
      green: 'team2',
    },
  },

  TWO_VS_TWO: {
    id: '2vs2',
    name: '2 vs 2',
    players: ['red', 'yellow', 'blue', 'green'],
    teams: {
      red: 'team1',
      yellow: 'team1',
      blue: 'team2',
      green: 'team2',
    },
  },
};

export const getGameMode = modeId => {
  return (
    Object.values(GAME_MODES).find(mode => mode.id === modeId) ||
    GAME_MODES.FOUR_PLAYERS
  );
};
