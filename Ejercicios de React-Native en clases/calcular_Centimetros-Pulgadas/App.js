import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [cm, setCm] = useState("");
  const [res, setRes] = useState("");

  const convertir = () => {
    const x = parseFloat(cm.replace(',', '.'));
    if (isNaN(x)) { Alert.alert("Error","Valor inválido"); return; }
    const pul = x / 2.54;
    setRes(`${x.toFixed(2)} cm = ${pul.toFixed(4)} pulgadas`);
  };

  return (
    <View style={styles.container}>
      <Text>Centímetros:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={cm} onChangeText={setCm} />
      <Button title="Convertir a pulgadas" onPress={convertir} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});

