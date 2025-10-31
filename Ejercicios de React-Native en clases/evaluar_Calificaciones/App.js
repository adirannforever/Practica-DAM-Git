import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";

export default function App() {
  const [cal1, setCal1] = useState("");
  const [cal2, setCal2] = useState("");
  const [cal3, setCal3] = useState("");
  const [cal4, setCal4] = useState("");
  const [resultado, setResultado] = useState(null);

  const calcularPromedio = () => {
    const c1 = parseFloat(cal1.replace(",", "."));
    const c2 = parseFloat(cal2.replace(",", "."));
    const c3 = parseFloat(cal3.replace(",", "."));
    const c4 = parseFloat(cal4.replace(",", "."));

    if ([c1, c2, c3, c4].some((v) => Number.isNaN(v))) {
      setResultado({ ok: false, msg: "Por favor ingresa solo números válidos en las cuatro calificaciones." });
      return;
    }

    if ([c1, c2, c3, c4].some((v) => v < 0 || v > 10)) {
      setResultado({ ok: false, msg: "Las calificaciones deben estar en el rango 0 a 10." });
      return;
    }

    const suma = c1 + c2 + c3 + c4;
    const promedio = +(suma / 4).toFixed(2);
    const minimo = Math.min(c1, c2, c3, c4);
    const maximo = Math.max(c1, c2, c3, c4);

    setResultado({
      ok: true,
      promedio,
      detalle: { c1, c2, c3, c4, minimo, maximo },
    });
  };

  const reiniciar = () => {
    setCal1(""); setCal2(""); setCal3(""); setCal4(""); setResultado(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Promedio de Calificaciones</Text>

      <TextInput
        placeholder="1ª Calificación (0-10)"
        keyboardType="numeric"
        style={styles.input}
        value={cal1}
        onChangeText={setCal1}
      />
      <TextInput
        placeholder="2ª Calificación (0-10)"
        keyboardType="numeric"
        style={styles.input}
        value={cal2}
        onChangeText={setCal2}
      />
      <TextInput
        placeholder="3ª Calificación (0-10)"
        keyboardType="numeric"
        style={styles.input}
        value={cal3}
        onChangeText={setCal3}
      />
      <TextInput
        placeholder="4ª Calificación (0-10)"
        keyboardType="numeric"
        style={styles.input}
        value={cal4}
        onChangeText={setCal4}
      />

      <View style={{ flexDirection: "row", gap: 10, marginTop: 8 }}>
        <View style={{ flex: 1, marginRight: 6 }}>
          <Button title="Calcular Promedio" onPress={calcularPromedio} color="#007AFF" />
        </View>
        <View style={{ flex: 1, marginLeft: 6 }}>
          <Button title="Reiniciar" onPress={reiniciar} color="#999" />
        </View>
      </View>

      {resultado !== null && (
        <View style={styles.output}>
          {!resultado.ok ? (
            <Text style={styles.error}>{resultado.msg}</Text>
          ) : (
            <>
              <Text style={styles.result}>El promedio es: {resultado.promedio}</Text>
              <Text>Detalle: {`[ ${resultado.detalle.c1}, ${resultado.detalle.c2}, ${resultado.detalle.c3}, ${resultado.detalle.c4} ]`}</Text>
              <Text>Mínimo: {resultado.detalle.minimo}</Text>
              <Text>Máximo: {resultado.detalle.maximo}</Text>
            </>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 18, fontWeight: "600", marginBottom: 12 },
  input: { borderWidth: 1, width: 220, marginVertical: 6, textAlign: "center", padding: 8, borderRadius: 6 },
  output: { marginTop: 14, alignItems: "flex-start" },
  result: { fontWeight: "700", marginBottom: 6 },
  error: { color: "crimson", fontWeight: "600" },
});
