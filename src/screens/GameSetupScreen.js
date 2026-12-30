import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useGameStore } from '../store/gameStore';

const gameModes = [
  {
    id: '2_players',
    title: '2 Players',
    subtitle: 'Friendly duel',
    colors: ['#FF5252', '#FFC83D'],
  },
  {
    id: '3_players',
    title: '3 Players',
    subtitle: 'Three-way battle',
    colors: ['#FF5252', '#3988FF', '#FFC83D'],
  },
  {
    id: '4_players',
    title: '4 Players',
    subtitle: 'Classic Ludo',
    colors: ['#FF5252', '#3988FF', '#FFC83D', '#36C978'],
  },
  {
    id: '1vs2',
    title: '1 vs 2',
    subtitle: 'Team challenge',
    colors: ['#FF5252', '#3988FF', '#FFC83D'],
    team: true,
  },
  {
    id: '1vs3',
    title: '1 vs 3',
    subtitle: 'Against all odds',
    colors: ['#FF5252', '#3988FF', '#FFC83D', '#36C978'],
    team: true,
  },
  {
    id: '2vs2',
    title: '2 vs 2',
    subtitle: 'Team up!',
    colors: ['#FF5252', '#FFC83D', '#3988FF', '#36C978'],
    team: true,
  },
];

const TEAM_ASSIGNMENTS = {
  '1vs2': [
    { name: 'RED', team: 'TEAM 1' },
    { name: 'BLUE', team: 'TEAM 2' },
    { name: 'YELLOW', team: 'TEAM 2' },
  ],
  '1vs3': [
    { name: 'RED', team: 'TEAM 1' },
    { name: 'BLUE', team: 'TEAM 2' },
    { name: 'YELLOW', team: 'TEAM 2' },
    { name: 'GREEN', team: 'TEAM 2' },
  ],
  '2vs2': [
    { name: 'RED', team: 'TEAM 1' },
    { name: 'YELLOW', team: 'TEAM 1' },
    { name: 'BLUE', team: 'TEAM 2' },
    { name: 'GREEN', team: 'TEAM 2' },
  ],
};

const GameSetupScreen = ({ navigation }) => {
  const [selectedMode, setSelectedMode] = useState('4_players');

  const startGame = useGameStore(state => state.startGame);

  const handleContinue = () => {
    startGame(selectedMode);

    navigation.navigate('Game', {
      mode: selectedMode,
    });
  };

  const renderModeCard = mode => {
    const isSelected = selectedMode === mode.id;

    return (
      <TouchableOpacity
        key={mode.id}
        activeOpacity={0.85}
        onPress={() => setSelectedMode(mode.id)}
        style={[styles.modeCard, isSelected && styles.selectedCard]}
      >
        <View style={styles.cardTop}>
          <View style={styles.playerIcons}>
            {mode.colors.map((color, index) => (
              <View
                key={index}
                style={[styles.playerDot, { backgroundColor: color }]}
              />
            ))}
          </View>

          {isSelected && (
            <View style={styles.checkCircle}>
              <Text style={styles.checkText}>✓</Text>
            </View>
          )}
        </View>

        <Text style={styles.modeTitle}>{mode.title}</Text>
        <Text style={styles.modeSubtitle}>{mode.subtitle}</Text>

        {mode.team && <Text style={styles.teamLabel}>TEAM MODE</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor="#25164A" barStyle="light-content" />

      <View style={styles.content}>
        {/* Top navigation */}
        <View style={styles.topRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
            activeOpacity={0.8}
          >
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.topLabel}>LET'S PLAY!</Text>

          <Text style={styles.dice}>🎲</Text>
        </View>

        {/* Heading */}
        <View style={styles.headingContainer}>
          <Text style={styles.heading}>Choose Your</Text>

          <Text style={styles.headingHighlight}>Game Mode!</Text>

          <Text style={styles.subtitle}>
            Pick your players and roll the dice!
          </Text>
        </View>

        {/* Game modes */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>GAME MODES</Text>

          <Text style={styles.sectionHint}>6 ways to play</Text>
        </View>

        <View style={styles.modeGrid}>{gameModes.map(renderModeCard)}</View>

        {/* Continue button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.85}
        >
          <Text style={styles.continueText}>LET'S GO!</Text>

          <Text style={styles.continueArrow}>➜</Text>
        </TouchableOpacity>

        <Text style={styles.footer}>GOOD LUCK & HAVE FUN! ✨</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 8,
  },

  topRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  backButton: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: 'rgba(45, 28, 82, 0.85)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.18)',
  },

  backText: {
    color: '#FFFFFF',
    fontSize: 32,
    lineHeight: 36,
  },

  topLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 3,
  },

  dice: {
    fontSize: 26,
  },

  headingContainer: {
    marginTop: 18,
    marginBottom: 20,
  },

  heading: {
    color: '#FFFFFF',
    fontSize: 29,
    fontWeight: '900',
  },

  headingHighlight: {
    color: '#FFD447',
    fontSize: 34,
    fontWeight: '900',
  },

  subtitle: {
    color: '#E0D7F3',
    fontSize: 12,
    marginTop: 7,
  },

  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 11,
  },

  sectionTitle: {
    color: '#FFD447',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },

  sectionHint: {
    color: '#E0D7F3',
    fontSize: 11,
    fontWeight: '600',
  },

  modeGrid: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignContent: 'space-between',
    rowGap: 10,
  },

  modeCard: {
    width: '48.5%',
    height: '31.5%',
    minHeight: 100,
    borderRadius: 18,
    padding: 12,
    backgroundColor: 'rgba(42, 28, 76, 0.88)',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.20)',
    justifyContent: 'center',
  },

  selectedCard: {
    borderColor: '#FFD447',
    borderWidth: 2.5,
    backgroundColor: 'rgba(75, 52, 111, 0.96)',
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 9,
  },

  playerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  playerDot: {
    width: 15,
    height: 15,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },

  checkCircle: {
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: '#FFD447',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkText: {
    color: '#25164A',
    fontWeight: '900',
    fontSize: 13,
  },

  modeTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '900',
  },

  modeSubtitle: {
    color: '#D0C4E8',
    fontSize: 10,
    marginTop: 4,
  },

  teamLabel: {
    color: '#FFD447',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 5,
  },

  continueButton: {
    height: 55,
    backgroundColor: '#FFD447',
    borderRadius: 17,
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
  },

  continueText: {
    color: '#25164A',
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: 2,
  },

  continueArrow: {
    color: '#25164A',
    fontSize: 23,
    fontWeight: '900',
    marginLeft: 12,
  },

  footer: {
    color: '#E0D7F3',
    textAlign: 'center',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 11,
  },
});

export default GameSetupScreen;
