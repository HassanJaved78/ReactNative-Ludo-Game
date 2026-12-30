export const rollDice = () => {
  return Math.floor(Math.random() * 6) + 1;
};

export const canTokenMove = (token, diceValue) => {
  if (!token || !diceValue || diceValue < 1 || diceValue > 6) {
    return false;
  }

  if (token.steps === -1) {
    return diceValue === 6;
  }

  return token.steps + diceValue <= 56;
};
