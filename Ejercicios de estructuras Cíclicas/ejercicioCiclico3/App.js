import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App3() {
  const [cal, setCal] = useState("");

  const validar = () => {
    const n = parseFloat(cal);
    if (isNaN(n) || n < 0 || n > 10) {
      Alert.alert("Error", "Introduce una calificación entre 0 y 10");
    } else {
      Alert.alert("Correcto", "Calificación válida: " + n);
    }
  };

  return (
    <View style={styles.container}>
      <Text>Introduce una calificación (0 a 10):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={cal} onChangeText={setCal} />
      <Button title="Validar" onPress={validar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
});
