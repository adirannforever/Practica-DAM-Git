import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App9() {
  const [h, setH] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const horas = parseFloat(h);
    if (isNaN(horas) || horas < 0) { Alert.alert("Error","Horas inválidas"); return; }
    const base = 50;
    const extra = 70;
    let total = horas <= 40 ? horas * base : 40 * base + (horas - 40) * extra;
    setRes(`Horas: ${horas}\nSalario: $${total.toFixed(2)}`);
  };

  return (
    <View style={styles.container}>
      <Text>Horas semanales:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={h} onChangeText={setH} />
      <Button title="Calcular salario" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
