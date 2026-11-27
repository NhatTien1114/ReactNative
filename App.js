import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.myText}>Hello React Native</Text>
      <Text style={styles.myText}>Hành trình thành thạo ReactNative</Text>
      <StatusBar style="auto" />
      <Button title="Press me" />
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
  myText: {
    color: "brown",
    fontSize: 20,
    fontWeight: "bold",
    borderWidth: 1,
    borderColor: "lightblue",
    padding: 10,
    margin: 10
  }
});
