import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [c, setC] = useState("");
  const [res, setRes] = useState("");

  const convertir = () => {
    const x = parseFloat(c.replace(',', '.'));
    if (isNaN(x)) { Alert.alert("Error","Ingresa un valor numérico"); return; }
    const f = x * 9/5 + 32;
    setRes(`${x.toFixed(2)} °C = ${f.toFixed(2)} °F`);
  };

  return (
    <View style={styles.container}>
      <Text>Grados Celsius:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={c} onChangeText={setC} />
      <Button title="Convertir a Fahrenheit" onPress={convertir} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
