// Traditional Ludo outer movement path.
// Each coordinate represents [row, column].

export const MAIN_PATH = [
  // Red starting section and top-left turn
  [6, 1],
  [6, 2],
  [6, 3],
  [6, 4],
  [6, 5],
  [5, 6],
  [4, 6],
  [3, 6],
  [2, 6],
  [1, 6],
  [0, 6],

  // Top turn
  [0, 7],
  [0, 8],

  // Blue starting section
  [1, 8],
  [2, 8],
  [3, 8],
  [4, 8],
  [5, 8],
  [6, 9],
  [6, 10],
  [6, 11],
  [6, 12],
  [6, 13],
  [6, 14],

  // Right turn
  [7, 14],
  [8, 14],

  // Yellow starting section
  [8, 13],
  [8, 12],
  [8, 11],
  [8, 10],
  [8, 9],
  [9, 8],
  [10, 8],
  [11, 8],
  [12, 8],
  [13, 8],
  [14, 8],

  // Bottom turn
  [14, 7],
  [14, 6],

  // Green starting section
  [13, 6],
  [12, 6],
  [11, 6],
  [10, 6],
  [9, 6],
  [8, 5],
  [8, 4],
  [8, 3],
  [8, 2],
  [8, 1],
  [8, 0],

  // Left turn
  [7, 0],
  [6, 0],
];

// Starting positions on the main path
export const PLAYER_STARTS = {
  red: 0,
  blue: 13,
  yellow: 26,
  green: 39,
};

// Safe square coordinates
export const SAFE_SPOTS = [
  [2, 6],
  [6, 12],
  [12, 8],
  [8, 2],
];

// Four colored home lanes
export const HOME_PATHS = {
  red: [
    [7, 1],
    [7, 2],
    [7, 3],
    [7, 4],
    [7, 5],
    [7, 6],
  ],

  blue: [
    [1, 7],
    [2, 7],
    [3, 7],
    [4, 7],
    [5, 7],
    [6, 7],
  ],

  yellow: [
    [7, 13],
    [7, 12],
    [7, 11],
    [7, 10],
    [7, 9],
    [7, 8],
  ],

  green: [
    [13, 7],
    [12, 7],
    [11, 7],
    [10, 7],
    [9, 7],
    [8, 7],
  ],
};

export const getPlayerPathIndex = (playerColor, steps) => {
  const startIndex = PLAYER_STARTS[playerColor];

  if (startIndex === undefined || steps < 0 || steps > 51) {
    return null;
  }

  return (startIndex + steps) % MAIN_PATH.length;
};

export const getPlayerPosition = (playerColor, steps) => {
  const pathIndex = getPlayerPathIndex(playerColor, steps);

  if (pathIndex === null) {
    return null;
  }

  return MAIN_PATH[pathIndex];
};
