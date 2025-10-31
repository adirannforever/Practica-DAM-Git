import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App10() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const x = parseInt(a,10), y = parseInt(b,10);
    if (isNaN(x) || isNaN(y)) { Alert.alert("Error","Introduce enteros válidos"); return; }
    setRes(`Menor: ${x < y ? x : y}`);
  };

  return (
    <View style={styles.container}>
      <Text>Primer entero:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={a} onChangeText={setA} />
      <Text>Segundo entero:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={b} onChangeText={setB} />
      <Button title="Mostrar menor" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});