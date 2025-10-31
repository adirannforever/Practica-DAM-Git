import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function App7() {
  const [res, setRes] = React.useState("");

  const ejecutar = () => {
    const nums = [];
    for (let i = 10; i <= 100; i += 10) nums.push(i);
    setRes(nums.join(", "));
  };

  return (
    <View style={styles.container}>
      <Button title="Mostrar 0-100" onPress={ejecutar} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});

