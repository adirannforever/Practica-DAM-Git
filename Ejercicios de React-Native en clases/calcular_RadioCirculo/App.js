import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [r, setR] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const radio = parseFloat(r.replace(',', '.'));
    if (isNaN(radio) || radio < 0) { Alert.alert("Error","Radio inválido"); return; }
    const area = Math.PI * radio * radio;
    const circ = 2 * Math.PI * radio;
    setRes(`Área = ${area.toFixed(4)} unidades²\nCircunferencia = ${circ.toFixed(4)} unidades`);
  };

  return (
    <View style={styles.container}>
      <Text>Radio:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={r} onChangeText={setR} />
      <Button title="Calcular área y circunferencia" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
