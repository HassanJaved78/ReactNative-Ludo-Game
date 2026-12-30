import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

import { useGameStore } from '../../store/gameStore';

export default function DeveloperTestPanel() {
  const runTestScenario = useGameStore(state => state.runTestScenario);
  const testResult = useGameStore(state => state.testResult);

  const renderButton = (title, scenario) => (
    <TouchableOpacity
      key={scenario}
      style={styles.button}
      onPress={() => runTestScenario(scenario)}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>DEVELOPER TESTS</Text>

      <View style={styles.buttons}>
        {renderButton('Test Capture', 'capture')}
        {renderButton('Test Safe', 'safe')}
        {renderButton('Test Win', 'win')}
        {renderButton('Test Home Entry', 'home_entry')}
      </View>

      {!!testResult && <Text style={styles.result}>{testResult}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F2F2F2',
    padding: 8,
    borderRadius: 8,
    marginVertical: 5,
  },
  heading: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#555555',
    marginBottom: 6,
  },
  buttons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 6,
  },
  button: {
    backgroundColor: '#333333',
    paddingVertical: 9,
    paddingHorizontal: 10,
    borderRadius: 6,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },
  result: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: 'bold',
    color: '#222222',
  },
});
