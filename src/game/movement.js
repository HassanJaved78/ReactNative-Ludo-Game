export const getNextTokenSteps = (token, diceValue) => {
  if (!token || !diceValue || diceValue < 1 || diceValue > 6) {
    return null;
  }

  if (token.steps === -1) {
    return diceValue === 6 ? 0 : null;
  }

  // Final winning position is now step 56.
  if (token.steps >= 56) {
    return null;
  }

  const nextSteps = token.steps + diceValue;

  if (nextSteps > 56) {
    return null;
  }

  return nextSteps;
};

export const moveToken = (token, diceValue) => {
  const nextSteps = getNextTokenSteps(token, diceValue);

  if (nextSteps === null) return token;

  return {
    ...token,
    steps: nextSteps,
    isHome: false,
    isFinished: nextSteps === 56,
  };
};
