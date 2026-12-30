import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';

export default function TokenPawn({ color, canMove, onPress, pawnStyle }) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      disabled={!canMove}
      onPressIn={onPress}
      style={[styles.tokenPawn, canMove && styles.movableToken, pawnStyle]}
    >
      <View style={[styles.pawnBase, { backgroundColor: color }]} />

      <View style={[styles.pawnStem, { backgroundColor: color }]} />

      <View style={[styles.pawnHead, { backgroundColor: color }]}>
        <View style={styles.pawnHighlight} />
        <View style={styles.pawnShine} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  tokenPawn: {
    width: '72%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    zIndex: 2,
  },

  pawnBase: {
    position: 'absolute',
    bottom: '8%',
    width: '78%',
    height: '24%',
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.45)',
  },

  pawnStem: {
    position: 'absolute',
    top: '38%',
    width: '40%',
    height: '36%',
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.3)',
  },

  pawnHead: {
    position: 'absolute',
    top: '3%',
    width: '64%',
    aspectRatio: 1,
    borderRadius: 100,
    borderWidth: 1.5,
    borderColor: 'rgba(0,0,0,0.5)',
    overflow: 'hidden',
  },

  pawnHighlight: {
    position: 'absolute',
    top: '10%',
    left: '15%',
    width: '70%',
    height: '40%',
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.25)',
  },

  pawnShine: {
    position: 'absolute',
    top: '15%',
    left: '22%',
    width: '24%',
    height: '13%',
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },

  movableToken: {
    borderWidth: 1.5,
    borderColor: '#02f522ff',
    borderRadius: 100,
    backgroundColor: 'rgba(102, 255, 0, 0.22)',
    shadowColor: '#02f522ff',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 7,
    elevation: 12,
    transform: [{ scale: 1.08 }],
  },
});
