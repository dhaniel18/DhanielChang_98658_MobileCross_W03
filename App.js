import React, { useState } from "react";
import { View, TextInput, StyleSheet } from "react-native";
import Counter from "./components/Counter";
import Profile from "./components/Profile";

export default function App() {

  const [age, setAge] = useState(20);
  const [name, setName] = useState("");
  const [savedName, setSavedName] = useState("Anonymous");
  const [showProfile, setShowProfile] = useState(false);

  const increment = () => setAge(age + 1);
  const decrement = () => setAge(age - 1);

  const passValue = () => {
    if (name === "") setSavedName("Anonymous");
    else setSavedName(name);

    setShowProfile(true);
  };

  return (
    <View style={styles.container}>

      {showProfile && (
        <Profile name={savedName} age={age} />
      )}

      <Counter
        value={age}
        onIncrement={increment}
        onDecrement={decrement}
        onPassValue={passValue}
      />

      <TextInput
        placeholder="Masukkan Nama"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",   // ⭐ penting: bukan space-between
    alignItems: "center",
    padding: 20,
  },

  input: {
    borderWidth: 1,
    width: "80%",
    padding: 12,
    marginTop: 20,
    borderRadius: 8,
  },
});
