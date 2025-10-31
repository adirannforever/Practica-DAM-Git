import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App7() {
  const [q, setQ] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const n = parseInt(q,10);
    if (isNaN(n) || n < 0) { Alert.alert("Error","Cantidad inválida"); return; }
    let unit;
    if (n >= 100) unit = 0.80;
    else if (n > 50) unit = 1.20;
    else if (n >= 30) unit = 1.50;
    else unit = 2.10;
    setRes(`Cantidad: ${n}\nPrecio unitario: $${unit.toFixed(2)}\nTotal: $${(unit*n).toFixed(2)}`);
  };

  return (
    <View style={styles.container}>
      <Text>Cant. lápices:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={q} onChangeText={setQ} />
      <Button title="Calcular costo" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});

