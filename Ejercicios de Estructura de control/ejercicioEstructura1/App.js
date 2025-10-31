import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [nums, setNums] = useState([]); 
  const [input, setInput] = useState("");
  const [maximo, setMaximo] = useState(null);

  const agregar = () => {
    const n = parseFloat(input);
    if (isNaN(n)) { Alert.alert("Error","Introduce un número válido"); return; }
    if (nums.length >= 5) { Alert.alert("Aviso","Ya se ingresaron 5 números"); return; }
    const next = [...nums, n];
    setNums(next);
    setInput("");
    if (next.length === 5) setMaximo(Math.max(...next));
  };

  const reiniciar = () => { setNums([]); setInput(""); setMaximo(null); };

  return (
    <View style={styles.container}>
      <Text>Ingresa número ({nums.length}/5):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={input} onChangeText={setInput} />
      <Button title="Agregar" onPress={agregar} />
      <Text style={styles.res}>Números: {nums.join(", ")}</Text>
      {maximo !== null && <Text style={styles.res}>Máximo: {maximo}</Text>}
      <Button title="Reiniciar" onPress={reiniciar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
