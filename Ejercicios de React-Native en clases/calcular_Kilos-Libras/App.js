import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [kg, setKg] = useState("");
  const [lb, setLb] = useState("");
  const [res, setRes] = useState("");

  const kgToLb = () => {
    const k = parseFloat(kg.replace(',', '.'));
    if (isNaN(k)) { Alert.alert("Error","Kg inválido"); return; }
    setRes(`${k} kg = ${(k * 2.20462).toFixed(4)} lb`);
  };

  const lbToKg = () => {
    const l = parseFloat(lb.replace(',', '.'));
    if (isNaN(l)) { Alert.alert("Error","Libras inválido"); return; }
    setRes(`${l} lb = ${(l / 2.20462).toFixed(4)} kg`);
  };

  return (
    <View style={styles.container}>
      <Text>Kg → lb:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={kg} onChangeText={setKg} />
      <Button title="Convertir Kg a lb" onPress={kgToLb} />
      <View style={styles.height} />
      <Text>lb → Kg:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={lb} onChangeText={setLb} />
      <Button title="Convertir lb a Kg" onPress={lbToKg} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
  height: { height: 10 },
});
