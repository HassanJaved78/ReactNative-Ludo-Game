import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HomeScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          style={styles.logo}
          source={require('../assets/images/logo.png')}
          resizeMode="cover"
        />
      </View>

      {/* Introduction */}
      <View style={styles.intro}>
        <Text style={styles.heading}>Roll the dice!</Text>

        <Text style={styles.subtitle}>
          Bring your friends together and enjoy the classic game.
        </Text>
      </View>

      {/* Play button */}
      <TouchableOpacity
        style={styles.playButton}
        activeOpacity={0.85}
        onPress={() => navigation.navigate('GameSetup')}
      >
        <Text style={styles.playButtonText}>PLAY NOW</Text>
        <Text style={styles.playArrow}>➜</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>MADE FOR FRIENDS • MADE FOR FUN</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#10172A',
    position: 'relative',
  },

  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    zIndex: 0,
  },

  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },

  header: {
    width: '100%',
    alignItems: 'center',
  },

  logo: {
    width: '80%',
    height: 180,
  },

  intro: {
    width: '100%',
    alignItems: 'center',
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  subtitle: {
    fontSize: 13,
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 7,
    lineHeight: 20,
  },

  playButton: {
    width: '100%',
    height: 58,
    borderRadius: 17,
    backgroundColor: '#F5C542',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  playButtonText: {
    fontSize: 17,
    fontWeight: '900',
    color: '#172033',
    letterSpacing: 2,
  },

  playArrow: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#172033',
    marginLeft: 12,
  },

  footer: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 2,
  },
});

export default HomeScreen;
