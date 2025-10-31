import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function App10() {
  const [res, setRes] = useState("");

  const calcular = () => {
    let suma = 0;
    for (let i = 1; i <= 100; i++) suma += i * i;
    setRes(`La suma de los cuadrados es: ${suma}`);
  };

  return (
    <View style={styles.container}>
      <Button title="Calcular suma" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 }, 
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
