import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function GameHeader({ onReset, onBack }) {
  return (
    <View style={styles.topBar}>
      <TouchableOpacity onPress={onBack} activeOpacity={0.7}>
        <Text style={styles.back}>‹</Text>
      </TouchableOpacity>

      <Text style={styles.title}>LUDO</Text>

      <TouchableOpacity onPress={onReset} activeOpacity={0.7}>
        <Text style={styles.menu}>↻</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  back: {
    fontSize: 36,
    color: '#20243A',
    fontWeight: '700',
  },
  title: {
    fontSize: 21,
    fontWeight: '900',
    color: '#20243A',
    letterSpacing: 2,
  },
  menu: {
    fontSize: 30,
    color: '#20243A',
    fontWeight: '700',
  },
});
