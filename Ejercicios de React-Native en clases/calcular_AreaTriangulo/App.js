import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [base, setBase] = useState("");
  const [altura, setAltura] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const b = parseFloat(base.replace(',', '.'));
    const h = parseFloat(altura.replace(',', '.'));
    if (isNaN(b) || isNaN(h) || b < 0 || h < 0) { Alert.alert("Error","Valores inválidos"); return; }
    const area = (b * h) / 2;
    setRes(`Área = ${area.toFixed(2)} unidades²`);
  };

  return (
    <View style={styles.container}>
      <Text>Base:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={base} onChangeText={setBase} />
      <Text>Altura:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={altura} onChangeText={setAltura} />
      <Button title="Calcular área" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
