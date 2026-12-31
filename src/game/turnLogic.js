const hasFinishedAllTokens = player => {
  return (
    player?.tokens?.length === 4 &&
    player.tokens.every(token => token.isFinished || token.steps === 56)
  );
};

export const getNextPlayerIndex = (currentIndex, players) => {
  if (!players || players.length === 0) return 0;

  // Find the next player who still has pawns to play.
  for (let offset = 1; offset <= players.length; offset++) {
    const nextIndex = (currentIndex + offset) % players.length;

    if (!hasFinishedAllTokens(players[nextIndex])) {
      return nextIndex;
    }
  }

  // Safety fallback if everyone has finished.
  return currentIndex;
};

export const shouldGetAnotherTurn = diceValue => {
  return diceValue === 6;
};

export const advanceTurn = (gameState, forceAnotherTurn = false) => {
  const { currentPlayerIndex, players, diceValue, winner } = gameState;

  if (winner) return gameState;

  const currentPlayer = players[currentPlayerIndex];
  const currentPlayerFinished = hasFinishedAllTokens(currentPlayer);

  let nextPlayerIndex;

  if (currentPlayerFinished) {
    nextPlayerIndex = getNextPlayerIndex(currentPlayerIndex, players);
  } else if (forceAnotherTurn || shouldGetAnotherTurn(diceValue)) {
    nextPlayerIndex = currentPlayerIndex;
  } else {
    nextPlayerIndex = getNextPlayerIndex(currentPlayerIndex, players);
  }

  return {
    ...gameState,
    currentPlayerIndex: nextPlayerIndex,
    isDiceRolled: false,
    diceValue: null,
  };
};

export const skipTurn = gameState => {
  if (!gameState || gameState.winner) return gameState;

  const nextPlayerIndex = getNextPlayerIndex(
    gameState.currentPlayerIndex,
    gameState.players,
  );

  return {
    ...gameState,
    currentPlayerIndex: nextPlayerIndex,
    isDiceRolled: false,
    diceValue: null,
  };
};
