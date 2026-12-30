import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const PLAYER_COLORS = {
  red: '#FF5252',
  blue: '#3988FF',
  green: '#36C978',
  yellow: '#FFC83D',
};

export default function WinnerScreen({ navigation, route }) {
  const { winner } = route.params || {};

  const isTeamWinner = winner?.type === 'team';

  const winnerName = isTeamWinner
    ? `TEAM ${String(winner.id).replace('team', '')}`
    : winner?.color?.toUpperCase() || 'PLAYER';

  const winnerColor = isTeamWinner
    ? '#FFD447'
    : PLAYER_COLORS[winner?.color] || '#FFD447';

  const handlePlayAgain = () => {
    navigation.reset({
      index: 1,
      routes: [{ name: 'Home' }, { name: 'GameSetup' }],
    });
  };

  const handleHome = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#25164A" barStyle="light-content" />

      <View style={styles.content}>
        <Text style={styles.trophy}>🏆</Text>

        <Text style={styles.congratulations}>CONGRATULATIONS!</Text>

        <Text style={styles.subtitle}>The game has finished!</Text>

        <View style={styles.winnerCard}>
          <Text style={styles.winnerLabel}>
            {isTeamWinner ? 'WINNING TEAM' : 'WINNER'}
          </Text>

          <View style={[styles.winnerDot, { backgroundColor: winnerColor }]} />

          <Text style={[styles.winnerName, { color: winnerColor }]}>
            {winnerName}
          </Text>

          <Text style={styles.winnerMessage}>
            {isTeamWinner ? 'Great teamwork!' : 'Well played!'}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.playButton}
          activeOpacity={0.85}
          onPress={handlePlayAgain}
        >
          <Text style={styles.playButtonText}>PLAY AGAIN</Text>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.homeButton}
          activeOpacity={0.85}
          onPress={handleHome}
        >
          <Text style={styles.homeButtonText}>BACK TO HOME</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>MADe FOR FRIENDS • MADE FOR FUN</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  trophy: {
    fontSize: 90,
    marginBottom: 18,
  },

  congratulations: {
    color: '#FFD447',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 1.5,
    textAlign: 'center',
  },

  subtitle: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 10,
  },

  winnerCard: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'rgba(42, 28, 76, 0.92)',
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#FFD447',
    paddingVertical: 30,
    marginVertical: 35,
  },

  winnerLabel: {
    color: '#E0D7F3',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 3,
  },

  winnerDot: {
    width: 28,
    height: 28,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    marginTop: 22,
  },

  winnerName: {
    fontSize: 34,
    fontWeight: '900',
    marginTop: 12,
  },

  winnerMessage: {
    color: '#FFFFFF',
    fontSize: 14,
    marginTop: 8,
  },

  playButton: {
    width: '100%',
    height: 58,
    borderRadius: 17,
    backgroundColor: '#FFD447',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  playButtonText: {
    color: '#25164A',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
  },

  arrow: {
    color: '#25164A',
    fontSize: 22,
    fontWeight: '900',
    marginLeft: 12,
  },

  homeButton: {
    width: '100%',
    height: 54,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    marginTop: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  homeButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
  },

  footer: {
    color: '#E0D7F3',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginTop: 35,
  },
});
