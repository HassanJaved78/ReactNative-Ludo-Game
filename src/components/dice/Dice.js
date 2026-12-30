import React, { useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Easing,
} from 'react-native';

export default function Dice({
  value,
  disabled = true,
  onPress,
  color = '#222222',
  activeColor = null,
}) {
  const rollAnim = useRef(new Animated.Value(0)).current;
  const bounceAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  const dots = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  };

  // Dice rolling animation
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

  // Bounce when dice value changes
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

  // Gentle pulse for active dice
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

  const rotation = rollAnim.interpolate({
    inputRange: [-1, 0, 1],
    outputRange: ['-18deg', '0deg', '18deg'],
  });

  return (
    <Animated.View
      style={{
        transform: [{ scale: pulseAnim }],
      }}
    >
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
              borderWidth: activeColor ? 2.5 : 1,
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
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  dice: {
    width: 43,
    height: 43,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 4,
    flexDirection: 'row',
    flexWrap: 'wrap',
    elevation: 4,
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
});
