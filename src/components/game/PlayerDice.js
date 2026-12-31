import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import Dice from '../dice/Dice';

const PLAYER_COLORS = {
  red: '#E53935',
  blue: '#1976D2',
  green: '#2E9D50',
  yellow: '#E5B800',
};

const ARROW_POSITION = {
  red: { left: '100%', marginLeft: 5 },
  green: { left: '100%', marginLeft: 5 },
  blue: { right: '100%', marginRight: 5 },
  yellow: { right: '100%', marginRight: 5 },
};

export default function PlayerDice({
  player,
  isCurrentPlayer,
  diceValue,
  isDiceRolled,
  winner,
  onRollDice,
  timerProgress,
}) {
  const arrowAnimation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!isCurrentPlayer || winner) {
      arrowAnimation.stopAnimation();
      arrowAnimation.setValue(0);
      return;
    }

    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(arrowAnimation, {
          toValue: 7,
          duration: 450,
          useNativeDriver: true,
        }),
        Animated.timing(arrowAnimation, {
          toValue: 0,
          duration: 450,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();
    return () => animation.stop();
  }, [isCurrentPlayer, winner, arrowAnimation]);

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
    <View style={styles.container}>
      <View style={styles.diceWrapper}>
        {isCurrentPlayer && !winner && (
          <Animated.Image
            source={require('../../assets/images/arrow.png')}
            resizeMode="contain"
            style={[
              styles.arrow,
              ARROW_POSITION[color],
              {
                transform: [
                  {
                    rotate:
                      color === 'red' || color === 'green' ? '0deg' : '180deg',
                  },
                  { translateX: arrowAnimation },
                ],
              },
            ]}
          />
        )}

        <Dice
          value={isCurrentPlayer && isDiceRolled ? diceValue : null}
          disabled={disabled}
          onPress={onRollDice}
          color={activeColor}
          activeColor={isCurrentPlayer && !winner ? activeColor : null}
          timerProgress={isCurrentPlayer && !winner ? timerProgress : null}
        />
      </View>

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

  diceWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },

  arrow: {
    position: 'absolute',
    width: 35,
    height: 25,
    top: '50%',
    marginTop: -12.5,
    zIndex: 10,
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
