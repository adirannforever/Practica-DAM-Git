import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";

export default function App() {
  const [an, setAn] = useState("");
  const [mes, setMes] = useState("");
  const [dia, setDia] = useState("");
  const [res, setRes] = useState("");

  const calcular = () => {
    const a = parseInt(an,10) || 0;
    const m = parseInt(mes,10) || 0;
    const d = parseInt(dia,10) || 0;
    if (a < 0 || m < 0 || d < 0) { Alert.alert("Error","Valores negativos no válidos"); return; }
    const diasTot = a * 365 + m * 30 + d;
    const minutos = diasTot * 24 * 60;
    setRes(`Aproximación (años*365, meses*30):\nDías totales: ${diasTot}\nMinutos vividos ≈ ${minutos.toLocaleString()}`);
  };

  return (
    <View style={styles.container}>
      <Text>Años:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={an} onChangeText={setAn} />
      <Text>Meses:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={mes} onChangeText={setMes} />
      <Text>Días:</Text>
      <TextInput style={styles.input} keyboardType="numeric" value={dia} onChangeText={setDia} />
      <Button title="Calcular minutos vividos" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  input: { borderWidth: 1, width: 140, marginVertical: 10, textAlign: "center", padding: 6 },
  res: { marginTop: 12, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});

