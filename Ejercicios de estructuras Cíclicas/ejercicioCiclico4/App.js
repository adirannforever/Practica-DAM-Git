import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App4() {
  const [salida, setSalida] = useState("");

  const leer = () => {
    let resultado = "";
    for (let i = 1; i <= 5; i++) {
      resultado += `Alumno ${i}: `;
      for (let j = 1; j <= 3; j++) {
        resultado += `C${j} `;
      }
      resultado += "\n";
    }
    setSalida(resultado);
  };

  return (
    <View style={styles.container}>
      <Button title="Leer alumnos" onPress={leer} />
      <Text style={styles.res}>{salida}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
