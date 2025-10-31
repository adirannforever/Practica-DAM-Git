import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [gal, setGal] = useState("");
  const [res, setRes] = useState("");

  const convertir = () => {
    const g = parseFloat(gal.replace(',', '.'));
    if (isNaN(g)) { Alert.alert("Error","Valor inválido"); return; }
    const litros = g * 3.78541;
    setRes(`${g} gal ≈ ${litros.toFixed(4)} L`);
  };

  return (
    <View style={styles.container}>
      <Text>Galones (US):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={gal} onChangeText={setGal} />
      <Button title="Convertir a litros" onPress={convertir} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});

