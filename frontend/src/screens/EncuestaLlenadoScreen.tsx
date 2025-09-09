/*import React, { useEffect, useState } from "react";
import { View, Text, TextInput, FlatList, Button, StyleSheet, Alert } from "react-native";
import { getEncuestas } from "../api/encuestas";
import { createEncuestado } from "../api/encuestados"; // lo puedes quitar si ya no creas encuestado

const EncuestaLlenadoScreen = ({ navigation }) => {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [encuestas, setEncuestas] = useState([]);
  const [selectedEncuesta, setSelectedEncuesta] = useState(null);
  const [respuestas, setRespuestas] = useState({});

  useEffect(() => {
    fetchEncuestas();
  }, []);

  const fetchEncuestas = async () => {
    try {
      const data = await getEncuestas();
      setEncuestas(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSelectEncuesta = (encuesta) => {
    setSelectedEncuesta(encuesta);
    setRespuestas({});
  };

  const handleRespuestaChange = (preguntaId, value) => {
    setRespuestas((prev) => ({ ...prev, [preguntaId]: value }));
  };

  const handleFinalizar = async () => {
    if (!nombre || !correo || !selectedEncuesta) {
      Alert.alert("Error", "Completa todos los campos y selecciona una encuesta");
      return;
    }

    // aquí simplemente mostramos un mensaje y redirigimos
    Alert.alert("¡Gracias!", "Encuesta completada (datos no guardados)");
    navigation.navigate("LoginScreen"); // vuelve al login/inicio
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Llenar Encuesta</Text>

      <TextInput
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
        style={styles.input}
      />
      <TextInput
        placeholder="Correo"
        value={correo}
        onChangeText={setCorreo}
        style={styles.input}
      />

      <Text style={styles.subtitle}>Selecciona una encuesta:</Text>
      <FlatList
        data={encuestas}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Button
            title={item.titulo}
            onPress={() => handleSelectEncuesta(item)}
            color={selectedEncuesta?.id === item.id ? "green" : "blue"}
          />
        )}
      />

      {selectedEncuesta && (
        <View style={styles.respuestasContainer}>
          <Text style={styles.subtitle}>Responde las preguntas:</Text>
          {selectedEncuesta.preguntas?.map((p) => (
            <View key={p.id} style={styles.pregunta}>
              <Text>{p.texto}</Text>
              <TextInput
                placeholder="Tu respuesta"
                value={respuestas[p.id] || ""}
                onChangeText={(text) => handleRespuestaChange(p.id, text)}
                style={styles.input}
              />
            </View>
          ))}
        </View>
      )}

      <Button title="Finalizar" onPress={handleFinalizar} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  subtitle: { fontSize: 18, fontWeight: "bold", marginTop: 16 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 8, marginVertical: 8 },
  respuestasContainer: { marginTop: 16 },
  pregunta: { marginBottom: 12 },
});

export default EncuestaLlenadoScreen;*/
