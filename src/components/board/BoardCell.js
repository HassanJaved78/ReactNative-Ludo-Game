import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { MAIN_PATH, PLAYER_STARTS, HOME_PATHS } from '../../game/boardConfig';

import TokenPawn from './TokenPawn';

const C = {
  red: '#E00000',
  blue: '#073ACB',
  green: '#008D43',
  yellow: '#FFD000',
  white: '#FFFFFF',
  black: '#111111',
};

const bases = [
  { id: 'red', color: C.red, row: 0, col: 0 },
  { id: 'blue', color: C.blue, row: 0, col: 9 },
  { id: 'green', color: C.green, row: 9, col: 0 },
  { id: 'yellow', color: C.yellow, row: 9, col: 9 },
];

const tokenSlots = [
  [1, 1],
  [1, 4],
  [4, 1],
  [4, 4],
];

const safeSpots = [
  [2, 6],
  [6, 12],
  [8, 2],
  [12, 8],
];

const isSafeSpot = (r, c) =>
  safeSpots.some(([row, col]) => row === r && col === c);

const getSafeSpotColor = (r, c) => {
  if (r === 2 && c === 6) return C.blue;
  if (r === 6 && c === 12) return C.yellow;
  if (r === 12 && c === 8) return C.green;
  if (r === 8 && c === 2) return C.red;

  return null;
};

const getTokenPosition = (player, token) => {
  if (!player || !token) return null;

  const color = player.color;
  const steps = token.steps;

  if (
    !color ||
    typeof steps !== 'number' ||
    !Number.isInteger(steps) ||
    steps < 0 ||
    steps > 56
  ) {
    return null;
  }

  // Outer track ends at step 50.
  if (steps <= 50) {
    const startIndex = PLAYER_STARTS?.[color];

    if (typeof startIndex !== 'number') return null;

    const pathIndex = (startIndex + steps) % 52;

    return MAIN_PATH?.[pathIndex] || null;
  }

  // Home lane starts at step 51.
  const homePath = HOME_PATHS?.[color];

  if (!Array.isArray(homePath)) return null;

  return homePath[steps - 51] || null;
};

export default function BoardCell({
  r,
  c,
  players,
  gameState,
  movableTokens,
  moveToken,
  animatingToken,
}) {
  const tokensHere = [];

  (Array.isArray(players) ? players : []).forEach(player => {
    if (!player || !Array.isArray(player.tokens)) return;

    player.tokens.forEach(token => {
      const position = getTokenPosition(player, token);

      if (position && position[0] === r && position[1] === c) {
        tokensHere.push({ player, token });
      }
    });
  });

  const base = bases.find(
    b => r >= b.row && r < b.row + 6 && c >= b.col && c < b.col + 6,
  );

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  const renderMovingTokens = () => {
    const visibleTokens = tokensHere.filter(
      ({ player, token }) =>
        !(
          animatingToken &&
          animatingToken.playerId === player.id &&
          animatingToken.tokenId === token.id
        ),
    );

    if (visibleTokens.length === 0) return null;

    const total = visibleTokens.length;

    // A single pawn keeps the original appearance.
    if (total === 1) {
      const { player, token } = visibleTokens[0];

      const canMove =
        player.id === currentPlayer?.id && movableTokens.includes(token.id);

      return (
        <TokenPawn
          color={C[player.color]}
          canMove={canMove}
          onPress={() => moveToken(token.id)}
        />
      );
    }

    // Two or more pawns use a compact flex layout.
    const columns = total <= 2 ? total : 2;

    return (
      <View style={styles.pawnCluster}>
        {visibleTokens.map(({ player, token }) => {
          const canMove =
            player.id === currentPlayer?.id && movableTokens.includes(token.id);

          return (
            <View
              key={`${player.id}-${token.id}`}
              style={[styles.pawnSlot, { width: `${100 / columns}%` }]}
            >
              <TokenPawn
                color={C[player.color]}
                canMove={canMove}
                onPress={() => moveToken(token.id)}
                pawnStyle={styles.clusterPawn}
              />
            </View>
          );
        })}
      </View>
    );
  };

  if (base) {
    const slotIndex = tokenSlots.findIndex(
      ([tr, tc]) => r === base.row + tr && c === base.col + tc,
    );

    if (slotIndex !== -1) {
      const player = players.find(p => p.color === base.id);
      const token = player?.tokens[slotIndex];

      if (!player || !token) {
        return (
          <View
            style={[
              styles.cell,
              styles.baseCell,
              { backgroundColor: base.color },
            ]}
          />
        );
      }

      const canMove =
        player.id === currentPlayer?.id && movableTokens.includes(token.id);

      return (
        <View
          style={[
            styles.cell,
            styles.baseCell,
            { backgroundColor: base.color },
          ]}
        >
          {token.steps === -1 &&
            !(
              animatingToken &&
              animatingToken.playerId === player.id &&
              animatingToken.tokenId === token.id
            ) && (
              <View style={styles.homePawnContainer}>
                <TokenPawn
                  color={base.color}
                  canMove={canMove}
                  onPress={() => moveToken(token.id)}
                />
              </View>
            )}
        </View>
      );
    }

    return (
      <View
        style={[styles.cell, styles.baseCell, { backgroundColor: base.color }]}
      />
    );
  }

  if (r >= 6 && r <= 8 && c >= 6 && c <= 8) {
    return <View style={styles.centerCell}>{renderMovingTokens()}</View>;
  }

  if (r >= 6 && r <= 8) {
    let color = C.white;

    if (r === 7 && c >= 1 && c <= 5) color = C.red;
    if (r === 7 && c >= 9 && c <= 13) color = C.yellow;

    if (r === 6 && c === 1) color = C.red;
    if (r === 8 && c === 13) color = C.yellow;

    const safeColor = getSafeSpotColor(r, c);

    return (
      <View style={[styles.cell, { backgroundColor: safeColor || color }]}>
        {isSafeSpot(r, c) && <Text style={styles.safeStar}>★</Text>}
        {renderMovingTokens()}
      </View>
    );
  }

  if (c >= 6 && c <= 8) {
    let color = C.white;

    if (c === 7 && r >= 1 && r <= 5) color = C.blue;
    if (c === 7 && r >= 9 && r <= 13) color = C.green;

    if (r === 1 && c === 8) color = C.blue;
    if (r === 13 && c === 6) color = C.green;

    const safeColor = getSafeSpotColor(r, c);

    return (
      <View style={[styles.cell, { backgroundColor: safeColor || color }]}>
        {isSafeSpot(r, c) && <Text style={styles.safeStar}>★</Text>}
        {renderMovingTokens()}
      </View>
    );
  }

  return <View style={styles.cell} />;
}

const styles = StyleSheet.create({
  cell: {
    flex: 1,
    backgroundColor: C.white,
    borderWidth: 0.55,
    borderColor: C.black,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },

  baseCell: {
    borderWidth: 0,
  },

  homePawnContainer: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centerCell: {
    flex: 1,
    backgroundColor: C.white,
    borderWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },

  pawnCluster: {
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
  },

  pawnSlot: {
    height: '50%',
    alignItems: 'center',
    justifyContent: 'center',
  },

  clusterPawn: {
    width: '90%',
    height: '90%',
    aspectRatio: undefined,
  },

  safeStar: {
    fontSize: 15,
    color: C.black,
    fontWeight: '900',
    position: 'absolute',
    zIndex: 0,
  },
});
