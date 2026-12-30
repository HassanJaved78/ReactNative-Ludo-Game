import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const PLAYER_COLORS = {
  red: '#E00000',
  blue: '#073ACB',
  green: '#008D43',
  yellow: '#FFD000',
};

export default function PlayerBar({ players, currentPlayerIndex }) {
  return (
    <View style={styles.players}>
      {players.map((player, index) => (
        <View
          key={player.id}
          style={[
            styles.player,
            { backgroundColor: PLAYER_COLORS[player.color] || player.color },
            index === currentPlayerIndex && styles.activePlayer,
          ]}
        >
          <Text style={styles.playerText}>{player.name}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  players: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
    marginBottom: 10,
  },
  player: {
    flex: 1,
    height: 37,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  activePlayer: {
    borderColor: '#111111',
  },
  playerText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
});
