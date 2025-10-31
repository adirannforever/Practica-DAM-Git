import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App8() {
  const [num, setNum] = useState("");
  const [tabla, setTabla] = useState("");

  const generar = () => {
    const n = parseInt(num);
    if (isNaN(n)) return setTabla("Número inválido");
    let out = "";
    for (let i = 1; i <= 10; i++) {
      out += `${n} x ${i} = ${n * i}\n`;
    }
    setTabla(out);
  };

  return (
    <View style={styles.container}>
      <Text>Introduce un número:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={num} onChangeText={setNum} />
      <Button title="Mostrar tabla" onPress={generar} />
      <Text style={styles.res}>{tabla}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
