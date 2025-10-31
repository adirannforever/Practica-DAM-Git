import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

export default function App() {
  const horas = 8 * 15;
  const tarifa = 50; 
  const compensacionPct = 0.02; 
  const imssPct = 0.015; 
  const isptPct = 0.012; 

  const [res, setRes] = useState("");

  const calcular = () => {
    const bruto = horas * tarifa;
    const compensacion = bruto * compensacionPct;
    const descuentos = bruto * (imssPct + isptPct);
    const neto = bruto + compensacion - descuentos;
    setRes(
      `Horas: ${horas}\nBruto: ${bruto.toFixed(2)}\nCompensación (2%): ${compensacion.toFixed(2)}\nDescuentos (IMSS+ISPT): ${descuentos.toFixed(2)}\nNeto: ${neto.toFixed(2)}`
    );
  };

  return (
    <View style={styles.container}>
      <Button title="Calcular salario neto (quincena)" onPress={calcular} />
      <Text style={styles.res}>{res}</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  res: { marginTop: 10, fontSize: 16, textAlign: "center", whiteSpace: "pre-line" },
});
