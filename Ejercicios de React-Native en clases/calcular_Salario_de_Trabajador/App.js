import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";

export default function AppSalarioConExtras() {
  const horasTotales = 80;
  const tarifaHora = 50;
  const sal = horasTotales * tarifaHora; 
  const compensationPct = 0.02; 
  const imssPct = 0.015;       
  const isptPct = 0.012;       
  const [hextras, setHextras] = useState(""); 
  const [resultado, setResultado] = useState(null);
  const calcular = () => {
    const extrasNum = parseFloat(hextras.replace(",", ".")) || 0;
    if (extrasNum < 0) {
      Alert.alert("Error", "Las horas extras no pueden ser negativas");
      return;
    }
    const compensacion = sal * compensationPct;
    const descuentoImss = sal * imssPct;
    const descuentoIspt = sal * isptPct;
    const pagoExtras = extrasNum * tarifaHora; 
    const neto = sal + compensacion - descuentoImss - descuentoIspt + pagoExtras;
    setResultado({
      salBruto: sal,
      compensacion,
      descuentoImss,
      descuentoIspt,
      pagoExtras,
      neto,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Calcular salario neto con horas extras</Text>

      <Text>Horas extras:</Text>
      <TextInput
        placeholder="Ingresa las horas extras"
        keyboardType="numeric"
        style={styles.input}
        value={hextras}
        onChangeText={setHextras}
      />

      <Button title="Calcular" onPress={calcular} />

      {resultado && (
        <View style={styles.outputBox}>
          <Text>Salario base (bruto): ${resultado.salBruto.toFixed(2)}</Text>
          <Text>Compensación ({(compensationPct * 100).toFixed(2)}%): ${resultado.compensacion.toFixed(2)}</Text>
          <Text>Descuento IMSS ({(imssPct * 100).toFixed(2)}%): -${resultado.descuentoImss.toFixed(2)}</Text>
          <Text>Descuento ISPT ({(isptPct * 100).toFixed(2)}%): -${resultado.descuentoIspt.toFixed(2)}</Text>
          <Text>Pago por horas extras: +${resultado.pagoExtras.toFixed(2)}</Text>
          <Text style={styles.result}>Salario neto: ${resultado.neto.toFixed(2)}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 16, marginBottom: 12, fontWeight: "600" },
  input: { borderWidth: 1, width: 200, marginVertical: 10, textAlign: "center", padding: 8 },
  outputBox: { marginTop: 14, alignItems: "flex-start" },
  result: { marginTop: 8, fontWeight: "700" },
});
