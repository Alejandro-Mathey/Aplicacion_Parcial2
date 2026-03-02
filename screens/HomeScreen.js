import { View, Text, StyleSheet, TouchableOpacity } from "react-native-web";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home</Text>
      <Text style={styles.subtitle}>Bienvenido a la pantalla de inicio</Text>
      {/* información personal del alumno */}
      <Text style={styles.info}>Nombre: Manuel Alejandro Mathey Ortiz</Text>
      <Text style={styles.info}>Carrera: Ingeniería en Sistemas – 5° cuatrimestre</Text>
      {/* botones de navegación */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("ExampleEvent", { nombre: 'Manuel Mathey' })}
      >
        <Text style={styles.buttonText}>Ir a Eventos</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Counter")}
      >
        <Text style={styles.buttonText}>Ir a Contador</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("AboutMe")}
      >
        <Text style={styles.buttonText}>Acerca de mí</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#79716B",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
  },
    subtitle: {
    color: "white",
    fontSize: 16,
    marginTop: 10,
    fontStyle: "italic",
  },
  info: {
    color: "#FFD700",
    fontSize: 16,
    marginTop: 6,
    textAlign: "center",
  },
  button: {
    marginTop: 20,
    backgroundColor: "#FF6B6B",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#FF5252",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    minWidth: 200,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});