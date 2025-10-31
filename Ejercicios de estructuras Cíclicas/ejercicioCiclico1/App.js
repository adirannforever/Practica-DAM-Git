import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  const [num, setNum] = useState("");
  const [resultado, setResultado] = useState("");

  const mostrar = () => {
    const n = parseInt(num, 10);
    if (isNaN(n)) {
      setResultado("Por favor ingresa un número válido");
      return;
    }
    let salida = [];
    for (let i = 1; i < n; i++) {
      salida.push(i);
    }
    setResultado(salida.join(", "));
  };

  return (
    <View style={styles.container}>
      <Text>Introduce un número:</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={num}
        onChangeText={setNum}
      />
      <Button title="Mostrar números" onPress={mostrar} />
      <Text style={styles.result}>{resultado}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  result: { marginTop: 10, fontSize: 16, textAlign: "center" },
});

