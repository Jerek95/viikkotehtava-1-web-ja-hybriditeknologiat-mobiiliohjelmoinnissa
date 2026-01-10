import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useEffect, useState } from 'react';

export default function App() {
  const [age, setAge] = useState<string>('')
  const ageNum: number = !isNaN(Number(age)) === true ? Number(age) : 0
  const lowerLimit: number = ageNum != 0 ? (220 - ageNum) * 0.65 : 0
  const upperLimit: number = ageNum != 0 ? (220 - ageNum) * 0.85 : 0
  

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Heart rate limits calculator</Text>
      <Text>Enter your age:</Text>
      <TextInput placeholder='Age...' keyboardType='number-pad' value={age} onChangeText={setAge} style={styles.input}/>
      <Text>Lower limit: {lowerLimit.toFixed(0)} bpm</Text>
      <Text>Upper limit: {upperLimit.toFixed(0)} bpm</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    margin: 24
  },
  header: {
    margin: 8,
    fontSize: 24
  },
  input: {
    margin: 16,
    borderColor: 'grey',
    borderWidth: 1
  }
});
