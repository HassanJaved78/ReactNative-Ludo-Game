import { MAIN_PATH, PLAYER_STARTS, SAFE_SPOTS } from './boardConfig';

const getGlobalPosition = (color, steps) => {
  if (
    !color ||
    !PLAYER_STARTS ||
    typeof PLAYER_STARTS[color] !== 'number' ||
    typeof steps !== 'number' ||
    steps < 0 ||
    steps >= 51
  ) {
    return null;
  }

  return (PLAYER_STARTS[color] + steps) % MAIN_PATH.length;
};

const isSafePosition = position => {
  if (position === null) return true;

  // All four starting squares are safe.
  const startingPositions = [
    PLAYER_STARTS.red,
    PLAYER_STARTS.blue,
    PLAYER_STARTS.yellow,
    PLAYER_STARTS.green,
  ];

  if (startingPositions.includes(position)) {
    return true;
  }

  const coordinate = MAIN_PATH[position];

  if (!coordinate) return true;

  const [row, col] = coordinate;

  return SAFE_SPOTS.some(
    ([safeRow, safeCol]) => safeRow === row && safeCol === col,
  );
};

export const getCapturedTokens = (players, movingPlayerId, newSteps) => {
  if (!Array.isArray(players)) return [];

  const movingPlayer = players.find(
    player => player && player.id === movingPlayerId,
  );

  if (!movingPlayer) return [];

  const landingPosition = getGlobalPosition(movingPlayer.color, newSteps);

  if (landingPosition === null || isSafePosition(landingPosition)) {
    return [];
  }

  const capturedTokens = [];

  players.forEach(player => {
    if (!player || !Array.isArray(player.tokens)) return;

    // Never capture your own pawns or your teammates' pawns.
    if (
      player.id === movingPlayerId ||
      (movingPlayer.team != null &&
        player.team != null &&
        player.team === movingPlayer.team)
    ) {
      return;
    }

    player.tokens.forEach(token => {
      if (!token) return;

      const opponentPosition = getGlobalPosition(player.color, token.steps);

      if (opponentPosition !== null && opponentPosition === landingPosition) {
        capturedTokens.push({
          playerId: player.id,
          tokenId: token.id,
        });
      }
    });
  });

  return capturedTokens;
};

export const resetCapturedTokens = (players, capturedTokens) => {
  return players.map(player => ({
    ...player,
    tokens: player.tokens.map(token => {
      const wasCaptured = capturedTokens.some(
        captured =>
          captured.playerId === player.id && captured.tokenId === token.id,
      );

      if (!wasCaptured) return token;

      return {
        ...token,
        steps: -1,
        isHome: true,
        isFinished: false,
      };
    }),
  }));
};
