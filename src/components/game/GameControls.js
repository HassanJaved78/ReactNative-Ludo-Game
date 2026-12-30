import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function GameControls({
  isDiceRolled,
  movableTokens,
  winner,
  onRollDice,
}) {
  const buttonText = winner
    ? 'GAME OVER'
    : isDiceRolled
    ? movableTokens.length > 0
      ? 'SELECT PAWN'
      : 'NO MOVES'
    : 'ROLL DICE';

  return (
    <View style={styles.bottomBar}>
      <TouchableOpacity
        style={[styles.rollButton, isDiceRolled && styles.disabledButton]}
        onPress={onRollDice}
        disabled={isDiceRolled || !!winner}
      >
        <Text style={styles.rollText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rollButton: {
    backgroundColor: '#111111',
    paddingHorizontal: 25,
    height: 43,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledButton: {
    opacity: 0.4,
  },
  rollText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
});
