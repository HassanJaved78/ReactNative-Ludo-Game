import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function GameHeader({ navigation, onReset }) {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>‹</Text>
      </TouchableOpacity>

      <Text style={styles.title}>LUDO</Text>

      <TouchableOpacity onPress={onReset}>
        <Text style={styles.menu}>↻</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  back: {
    fontSize: 36,
    color: '#111111',
  },
  title: {
    fontSize: 20,
    fontWeight: '900',
    color: '#111111',
    letterSpacing: 3,
  },
  menu: {
    fontSize: 24,
    color: '#111111',
  },
});
