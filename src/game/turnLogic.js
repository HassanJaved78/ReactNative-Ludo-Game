export const getNextPlayerIndex = (currentIndex, players) => {
  if (!players || players.length === 0) return 0;

  return (currentIndex + 1) % players.length;
};

export const shouldGetAnotherTurn = diceValue => {
  return diceValue === 6;
};

export const advanceTurn = gameState => {
  const { currentPlayerIndex, players, diceValue, winner } = gameState;

  if (winner) {
    return gameState;
  }

  const nextPlayerIndex = shouldGetAnotherTurn(diceValue)
    ? currentPlayerIndex
    : getNextPlayerIndex(currentPlayerIndex, players);

  return {
    ...gameState,
    currentPlayerIndex: nextPlayerIndex,
    isDiceRolled: false,
    diceValue: null,
  };
};
