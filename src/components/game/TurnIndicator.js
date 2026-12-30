import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PLAYER_COLORS = {
  red: '#E00000',
  blue: '#073ACB',
  green: '#008D43',
  yellow: '#FFD000',
};

export default function TurnIndicator({
  player,
  message,
  winnerMessage,
  hasWinner,
}) {
  return (
    <View style={[styles.turnBar, hasWinner && styles.winnerTurnBar]}>
      {hasWinner ? (
        <Text style={styles.winnerText}>{winnerMessage}</Text>
      ) : (
        <>
          <View
            style={[
              styles.turnColor,
              {
                backgroundColor: PLAYER_COLORS[player?.color] || '#E00000',
              },
            ]}
          />

          <Text style={styles.turnText}>{message}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  turnBar: {
    height: 35,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  turnColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  turnText: {
    color: '#111111',
    fontWeight: '800',
    fontSize: 12,
  },
  winnerTurnBar: {
    backgroundColor: '#111111',
    borderRadius: 5,
    marginVertical: 3,
  },
  winnerText: {
    color: '#FFD000',
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 1,
  },
});
