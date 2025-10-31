import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function App6() {
  const [res, setRes] = React.useState("");

  const ejecutar = () => {
    const pares = [];
    for (let i = 2; i <= 15; i += 2) pares.push(i);
    setRes(pares.join(", "));
  };

  return (
    <View style={styles.container}>
      <Button title="Mostrar pares" onPress={ejecutar} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});
