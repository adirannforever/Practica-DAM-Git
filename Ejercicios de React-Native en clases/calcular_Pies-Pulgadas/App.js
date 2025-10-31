import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [ft, setFt] = useState("");
  const [res, setRes] = useState("");

  const convertir = () => {
    const f = parseFloat(ft.replace(',', '.'));
    if (isNaN(f)) { Alert.alert("Error","Valor inválido"); return; }
    const pul = f * 12;
    setRes(`${f} ft = ${pul.toFixed(2)} pulgadas`);
  };

  return (
    <View style={styles.container}>
      <Text>Pies (ft):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={ft} onChangeText={setFt} />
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
