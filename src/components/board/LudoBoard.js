import React, { useLayoutEffect, useRef, useState } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';

import BoardCell from './BoardCell';
import CenterFinish from './CenterFinish';
import TokenPawn from './TokenPawn';

import { MAIN_PATH, PLAYER_STARTS, HOME_PATHS } from '../../game/boardConfig';

const COLORS = {
  red: '#E00000',
  blue: '#073ACB',
  green: '#008D43',
  yellow: '#FFD000',
};

const BASES = {
  red: [0, 0],
  blue: [0, 9],
  green: [9, 0],
  yellow: [9, 9],
};

const TOKEN_SLOTS = [
  [1, 1],
  [1, 4],
  [4, 1],
  [4, 4],
];

const getPosition = (color, steps) => {
  if (steps < 0) return null;

  if (steps <= 50) {
    const startIndex = PLAYER_STARTS[color];

    if (typeof startIndex !== 'number') return null;

    return MAIN_PATH[(startIndex + steps) % 52];
  }

  return HOME_PATHS[color]?.[steps - 51] || null;
};

const getBasePosition = (color, tokenId) => {
  const base = BASES[color];
  const slot = TOKEN_SLOTS[tokenId];

  if (!base || !slot) return null;

  return [base[0] + slot[0], base[1] + slot[1]];
};

const HomeCircles = ({ boardWidth }) => {
  if (!boardWidth) return null;

  // Exclude the board's left and right borders.
  const cellSize = (boardWidth - 3) / 15;
  const circleSize = cellSize * 1.1;

  return (
    <>
      {Object.entries(BASES).map(([color, [baseRow, baseCol]]) =>
        TOKEN_SLOTS.map(([slotRow, slotCol], index) => {
          const centerX = (baseCol + slotCol + 0.5) * cellSize;
          const centerY = (baseRow + slotRow + 0.5) * cellSize;

          return (
            <View
              key={`${color}-${index}`}
              pointerEvents="none"
              style={{
                position: 'absolute',
                left: centerX - circleSize / 2,
                top: centerY - circleSize / 2,
                width: circleSize,
                height: circleSize,
                borderRadius: circleSize / 2,
                backgroundColor: '#FFFFFF',
                borderWidth: 1.5,
                borderColor: COLORS[color],
                zIndex: 1,
              }}
            />
          );
        }),
      )}
    </>
  );
};

export default function LudoBoard({
  players,
  gameState,
  movableTokens,
  moveToken,
}) {
  const [boardWidth, setBoardWidth] = useState(0);
  const [activeMove, setActiveMove] = useState(null);

  const animatedProgress = useRef(new Animated.Value(0)).current;

  const handleMoveToken = tokenId => {
    if (activeMove) return;

    const currentPlayer = gameState.players[gameState.currentPlayerIndex];

    const token = currentPlayer?.tokens.find(item => item.id === tokenId);

    if (!token || !movableTokens.includes(tokenId)) return;

    const targetSteps =
      token.steps === -1 ? 0 : token.steps + gameState.diceValue;

    if (targetSteps > 56) return;

    const fromPosition =
      token.steps === -1
        ? getBasePosition(currentPlayer.color, token.id)
        : getPosition(currentPlayer.color, token.steps);

    const route = [];

    for (let step = Math.max(token.steps + 1, 0); step <= targetSteps; step++) {
      const position = getPosition(currentPlayer.color, step);
      if (position) route.push(position);
    }

    if (!fromPosition || route.length === 0) return;

    const newMove = {
      key: `${currentPlayer.id}-${token.id}`,
      playerId: currentPlayer.id,
      tokenId: token.id,
      color: currentPlayer.color,
      fromPosition,
      route,
    };

    animatedProgress.stopAnimation();
    animatedProgress.setValue(0);

    // Hide the original pawn and prepare the animated pawn first.
    setActiveMove(newMove);

    // Update the actual game state after the first render.
    requestAnimationFrame(() => {
      moveToken(tokenId);
    });
  };

  useLayoutEffect(() => {
    if (!activeMove || boardWidth <= 0) return;

    const cellSize = boardWidth / 15;
    const pawnSize = cellSize * 0.72;

    const path = [activeMove.fromPosition, ...activeMove.route];

    const xValues = path.map(
      ([row, col]) => col * cellSize + (cellSize - pawnSize) / 2,
    );

    const yValues = path.map(
      ([row, col]) => row * cellSize + (cellSize - pawnSize) / 2,
    );

    animatedProgress.setValue(0);

    const animation = Animated.timing(animatedProgress, {
      toValue: path.length - 1,
      duration: activeMove.route.length * 90,
      easing: Easing.linear,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished) {
        setActiveMove(current =>
          current?.key === activeMove.key ? null : current,
        );
      }
    });

    return () => animation.stop();
  }, [activeMove, boardWidth, animatedProgress]);

  const displayMove = activeMove;

  const animatingToken = displayMove
    ? {
        playerId: displayMove.playerId,
        tokenId: displayMove.tokenId,
      }
    : null;

  const cellSize = boardWidth / 15;
  const pawnSize = cellSize * 0.72;

  const path = displayMove
    ? [displayMove.fromPosition, ...displayMove.route]
    : [
        [0, 0],
        [0, 0],
      ];

  const xValues = path.map(
    ([row, col]) => col * cellSize + (cellSize - pawnSize) / 2,
  );

  const yValues = path.map(
    ([row, col]) => row * cellSize + (cellSize - pawnSize) / 2,
  );

  const inputRange = path.map((_, index) => index);

  const translateX = animatedProgress.interpolate({
    inputRange,
    outputRange: xValues,
  });

  const translateY = animatedProgress.interpolate({
    inputRange,
    outputRange: yValues,
  });

  return (
    <View
      style={styles.board}
      onLayout={event => setBoardWidth(event.nativeEvent.layout.width)}
    >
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
              moveToken={handleMoveToken}
              animatingToken={animatingToken}
            />
          ))}
        </View>
      ))}

      <HomeCircles boardWidth={boardWidth} />
      <View pointerEvents="none" style={styles.centerOverlay}>
        <CenterFinish />
      </View>

      {displayMove && boardWidth > 0 && (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.animatedPawn,
            {
              width: pawnSize,
              height: pawnSize,

              left: activeMove ? 0 : xValues[0],
              top: activeMove ? 0 : yValues[0],

              transform: activeMove ? [{ translateX }, { translateY }] : [],
            },
          ]}
        >
          <TokenPawn color={COLORS[displayMove.color]} canMove={false} />
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  board: {
    width: '100%',
    aspectRatio: 1,
    borderWidth: 1.5,
    borderColor: '#111111',
    overflow: 'visible',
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

  animatedPawn: {
    position: 'absolute',
    top: 0,
    left: 0,
    zIndex: 100,
    elevation: 20,
  },
});
