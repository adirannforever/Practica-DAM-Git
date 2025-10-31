import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function App2() {
  const [res, setRes] = useState("");

  const generar = () => {
    let salida = "";
    for (let i = 1; i <= 30; i++) {
      salida += i + " ";
      if (i % 7 === 0) salida += "\n";
    }
    setRes(salida);
  };

  return (
    <View style={styles.container}>
      <Button title="Imprimir números" onPress={generar} />
      <Text style={styles.res}>{res}</Text>
    </View>
    
  );
  
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
