import React from 'react';
import { View, StyleSheet } from 'react-native';

import BoardCell from './BoardCell';
import CenterFinish from './CenterFinish';

export default function LudoBoard({
  players,
  gameState,
  movableTokens,
  moveToken,
}) {
  return (
    <View style={styles.board}>
      {Array.from({ length: 15 }, (_, r) => (
        <View key={r} style={styles.boardRow}>
          {Array.from({ length: 15 }, (_, c) => (
            <BoardCell
              key={`${r}-${c}`}
              r={r}
              c={c}
              players={players}
              gameState={gameState}
              movableTokens={movableTokens}
              moveToken={moveToken}
            />
          ))}
        </View>
      ))}

      <View style={styles.centerOverlay}>
        <CenterFinish />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 1.5,
    borderColor: '#111111',
  },
  boardRow: {
    flex: 1,
    flexDirection: 'row',
  },
  centerOverlay: {
    position: 'absolute',
    left: '40%',
    right: '40%',
    top: '40%',
    bottom: '40%',
    borderWidth: 0.5,
    borderColor: '#111111',
  },
});
