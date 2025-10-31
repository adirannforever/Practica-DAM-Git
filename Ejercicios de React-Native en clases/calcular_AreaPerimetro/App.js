import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [lado, setLado] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const w = parseFloat(lado.replace(',', '.'));
    if (isNaN(w) || w < 0) 
    { 
    Alert.alert("Error","Valores inválidos");
    return;
    }
    const area = w * w;
    const perim = w * 4;
    setRes(`Área = ${area.toFixed(2)} unidades²\nPerímetro = ${perim.toFixed(2)} unidades`);
  };

  return (
    <View style={styles.container}>
      <Text>Calcular area y perimetro de un cuadrado</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={lado} onChangeText={setLado} />
      <Button title="Calcular área y perímetro" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
