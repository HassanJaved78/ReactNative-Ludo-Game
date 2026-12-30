import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Dice from '../dice/Dice';

const PLAYER_COLORS = {
  red: '#E53935',
  blue: '#1976D2',
  green: '#2E9D50',
  yellow: '#E5B800',
};

export default function PlayerDice({
  player,
  isCurrentPlayer,
  diceValue,
  isDiceRolled,
  winner,
  onRollDice,
  positionStyle,
}) {
  if (!player) return null;

  const color = player.color.toLowerCase();
  const activeColor = PLAYER_COLORS[color] || '#333333';

  const disabled = !isCurrentPlayer || isDiceRolled || !!winner;

  const teamLabel =
    player.team === 'team1'
      ? 'TEAM 1'
      : player.team === 'team2'
      ? 'TEAM 2'
      : null;

  return (
    <View style={[styles.container, positionStyle]}>
      <Dice
        value={isCurrentPlayer && isDiceRolled ? diceValue : null}
        disabled={disabled}
        onPress={onRollDice}
        color={activeColor}
        activeColor={isCurrentPlayer && !winner ? activeColor : null}
      />

      {teamLabel && (
        <View style={styles.teamBadge}>
          <Text style={styles.teamText}>{teamLabel}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  teamBadge: {
    marginTop: 3,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    backgroundColor: 'rgba(37,22,74,0.9)',
    borderWidth: 1,
    borderColor: '#FFD447',
  },

  teamText: {
    color: '#FFD447',
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
