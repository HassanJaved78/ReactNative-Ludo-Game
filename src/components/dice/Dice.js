import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';
import Svg, { Rect } from 'react-native-svg';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

const DICE_SIZE = 43;
const BORDER_RADIUS = 8;
const STROKE_WIDTH = 2.5;

const BORDER_PATH =
  2 * (2 * (DICE_SIZE - STROKE_WIDTH) - 4 * BORDER_RADIUS) +
  2 * Math.PI * BORDER_RADIUS;

export default function Dice({
  value,
  disabled = true,
  onPress,
  color = '#222222',
  activeColor = null,
  timerProgress = null,
}) {
  const rollAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(1)).current;

  const dots = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  const handlePress = () => {
    if (disabled) return;

    rollAnim.setValue(0);

    Animated.sequence([
      Animated.timing(rollAnim, {
        toValue: 1,
        duration: 150,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(rollAnim, {
        toValue: -1,
        duration: 150,
        easing: Easing.out(Easing.quad),
        useNativeDriver: true,
      }),
      Animated.timing(rollAnim, {
        toValue: 0,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();

    onPress?.();
  };

  useEffect(() => {
    if (value == null) return;

    bounceAnim.setValue(0.7);

    Animated.spring(bounceAnim, {
      toValue: 1,
      friction: 4,
      tension: 120,
      useNativeDriver: true,
    }).start();
  }, [value, bounceAnim]);

  useEffect(() => {
    if (!activeColor || disabled) {
      pulseAnim.stopAnimation();
      pulseAnim.setValue(1);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => animation.stop();
  }, [activeColor, disabled, pulseAnim]);

  useEffect(() => {
    progressAnim.stopAnimation();

    if (timerProgress == null) {
      progressAnim.setValue(1);
      return;
    }

    progressAnim.setValue(timerProgress);
  }, [timerProgress, progressAnim]);

  const rotation = rollAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-18deg', '0deg', '18deg'],
  });

  const dashOffset = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [BORDER_PATH, 0],
    extrapolate: 'clamp',
  });

  const timerColor = progressAnim.interpolate({
    inputRange: [0, 0.2, 0.5, 1],
    outputRange: ['#E53935', '#E53935', '#F0B429', '#20B85A'],
  });

  const showTimer = timerProgress != null;

  return (
    <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
      <Animated.View
        style={{
          transform: [{ rotate: rotation }, { scale: bounceAnim }],
        }}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={disabled}
          onPress={handlePress}
          style={[
            styles.dice,
            {
              borderColor: activeColor || '#BDBDBD',
              borderWidth: 1,
            },
            disabled && styles.disabledDice,
          ]}
        >
          {Array.from({ length: 9 }, (_, index) => (
            <View key={index} style={styles.dotCell}>
              {dots[value]?.includes(index) && (
                <View style={[styles.dot, { backgroundColor: color }]} />
              )}
            </View>
          ))}

          {showTimer && (
            <View pointerEvents="none" style={styles.timerOverlay}>
              <Svg width={DICE_SIZE + 2} height={DICE_SIZE + 2}>
                <AnimatedRect
                  x={STROKE_WIDTH / 2}
                  y={STROKE_WIDTH / 2}
                  width={DICE_SIZE + 2 - STROKE_WIDTH}
                  height={DICE_SIZE + 2 - STROKE_WIDTH}
                  rx={BORDER_RADIUS}
                  ry={BORDER_RADIUS}
                  fill="none"
                  stroke={timerColor}
                  strokeWidth={STROKE_WIDTH}
                  strokeDasharray={`${BORDER_PATH} ${BORDER_PATH}`}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  rotation="-90"
                  origin={`${(DICE_SIZE + 2) / 2}, ${(DICE_SIZE + 2) / 2}`}
                />
              </Svg>
            </View>
          )}
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dice: {
    width: DICE_SIZE,
    height: DICE_SIZE,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    elevation: 4,
    position: 'relative',
    marginVertical: 4,
  },

  disabledDice: {
    opacity: 0.65,
  },

  dotCell: {
    width: '33.33%',
    height: '33.33%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },

  timerOverlay: {
    position: 'absolute',
    top: -2,
    left: -2,
    width: DICE_SIZE + 2,
    height: DICE_SIZE + 2,
  },
});
