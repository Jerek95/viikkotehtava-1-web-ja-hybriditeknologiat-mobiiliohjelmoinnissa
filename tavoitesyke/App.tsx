import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [lowerLimit, setLowerLimit] = useState(0)
  const [upperLimit, setUpperLimit] = useState(0)
  const [age, setAge] = useState(0)

  return (
    <View style={styles.container}>
      <Text>Heart rate limits calculator</Text>
      <Text>Enter your age:</Text>
      <TextInput placeholder='Age...' keyboardType='number-pad'></TextInput>
      <Text>Lower limit: {lowerLimit} bpm</Text>
      <Text>Upper limit: {upperLimit} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
