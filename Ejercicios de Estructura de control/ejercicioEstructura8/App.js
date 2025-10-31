import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App8() {
  const [q, setQ] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const n = parseInt(q,10);
    if (isNaN(n) || n < 0) { Alert.alert("Error","Cantidad inválida"); return; }
    let total = 0;
    if (n <= 10) total = n * 250;
    else total = 10 * 250 + (n - 10) * 230;
    setRes(`Bates comprados: ${n}\nTotal: $${total.toFixed(2)}`);
  };

  return (
    <View style={styles.container}>
      <Text>Cant. bates:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={q} onChangeText={setQ} />
      <Button title="Calcular" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});

