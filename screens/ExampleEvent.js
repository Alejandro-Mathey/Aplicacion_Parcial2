import { View, Text, StyleSheet, Button, Alert, TouchableOpacity } from "react-native";

export default function EventsExample({ navigation, route }) {
    const { nombre } = route.params || {};
    const total = route.params?.total;

    //siempre la funciones van antes del return
    const handlePress = () => {
        alert("¡Botón presionado!");
    }

    const handleShowData = () => {
        // mostrar ambos valores en un Alert
        let message = `Nombre: ${nombre || 'N/A'}`;
        if (total !== undefined) {
            message += `\nContador: ${total}`;
        }
        alert('Datos recibidos', message);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.text}>Ejemplo de Eventos</Text>
            <Text style={styles.text}>Hola{nombre ? `, ${nombre}` : ''}!</Text>
            {total !== undefined && (
                <Text style={styles.text}>Contador recibido: {total}</Text>
            )}
            <TouchableOpacity style={styles.button} onPress={handleShowData}>
                <Text style={styles.buttonText}>Mostrar datos en Alert</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={styles.homeButton}
                onPress={() => navigation.navigate("Home") }
            >
                <Text style={styles.homeButtonText}>Volver a Home</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
container : {
    flex: 1,
    backgroundColor: "#ffd2af",
    alignItems: "center",
    justifyContent: "center",
},
text: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
},
homeButton: {
    marginTop: 20,
    backgroundColor: "#FF6B6B",
    paddingVertical: 15,
    paddingHorizontal: 30,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#FF5252",
},
homeButtonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
},

button: {
    marginTop: 16,
    backgroundColor: "#34D399",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
},
buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
},

});