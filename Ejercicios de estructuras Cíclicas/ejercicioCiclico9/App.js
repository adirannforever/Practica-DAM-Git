import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App9() {
  const [resp, setResp] = useState("");
  const [activo, setActivo] = useState(true);
  const [hist, setHist] = useState([]);

  const procesar = () => {
    if (resp.toUpperCase() === "N") setActivo(false);
    setHist([...hist, resp.toUpperCase()]);
    setResp("");
  };

  return (
    <View style={styles.container}>
      {activo ? (
        <>
          <Text>¿Desea continuar? (S/N)</Text>
          <TextInput style={styles.input} value={resp} onChangeText={setResp} />
          <Button title="Responder" onPress={procesar} />
        </>
      ) : (
        <Text>Programa finalizado.</Text>
      )}
      <Text style={styles.res}>Historial: {hist.join(", ")}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 100, marginVertical: 10, textAlign: "center" },
  res: { marginTop: 10, fontSize: 16, textAlign: "center" },
});

