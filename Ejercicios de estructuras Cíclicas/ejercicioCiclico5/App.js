import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App5() {
  const [cal, setCal] = useState("");
  const [validas, setValidas] = useState([]);

  const agregar = () => {
    const n = parseFloat(cal);
    if (n >= 6 && n <= 10 && !isNaN(n)) {
      setValidas([...validas, n]);
    }
    setCal("");
  };

  return (
    <View style={styles.container}>
      <Text>Introduce calificación (6 a 10):</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={cal} onChangeText={setCal} />
      <Button title="Agregar" onPress={agregar} />
      <Text style={styles.res}>Válidas: {validas.join(", ")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
