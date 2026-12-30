const hasPlayerFinished = player =>
  player.tokens.every(token => token.isFinished && token.steps === 56);

export const getWinner = players => {
  if (!players || players.length === 0) return null;

  const isTeamMode = players.some(
    player => player.team !== null && player.team !== undefined,
  );

  if (!isTeamMode) {
    const winningPlayer = players.find(hasPlayerFinished);

    if (winningPlayer) {
      return {
        type: 'player',
        id: winningPlayer.id,
        color: winningPlayer.color,
      };
    }

    return null;
  }

  const teams = {};

  players.forEach(player => {
    if (player.team !== null && player.team !== undefined) {
      if (!teams[player.team]) {
        teams[player.team] = [];
      }

      teams[player.team].push(player);
    }
  });

  for (const [teamId, teamPlayers] of Object.entries(teams)) {
    if (teamPlayers.every(hasPlayerFinished)) {
      return {
        type: 'team',
        id: teamId,
      };
    }
  }

  return null;
};
