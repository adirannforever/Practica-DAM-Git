import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [inches, setInches] = useState("");
  const [res, setRes] = useState("");

  const convertir = () => {
    const i = parseFloat(inches.replace(',', '.'));
    if (isNaN(i)) { Alert.alert("Error","Valor inválido"); return; }
    const m = i * 0.0254;
    setRes(`${i} in = ${m.toFixed(4)} m`);
  };
  
  return (
    <View style={styles.container}>
      <Text>Pulgadas (in):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={inches} onChangeText={setInches} />
      <Button title="Convertir a metros" onPress={convertir} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
