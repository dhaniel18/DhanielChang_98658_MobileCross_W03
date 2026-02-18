import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function Counter(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.ageText}>Age: {props.value}</Text>

      <Button title="Increment" onPress={props.onIncrement} />
      <Button title="Decrement" onPress={props.onDecrement} />
      <Button title="Pass Value" onPress={props.onPassValue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
  },

  ageText: {
    fontSize: 20,
    marginBottom: 15,
    textAlign: "center",
  },
});
