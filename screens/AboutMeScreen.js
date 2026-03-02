import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function AboutMeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Acerca de mí</Text>
      <Text style={styles.description}>
        Hola, soy Manuel Alejandro Mathey Ortiz, estudiante de Ingeniería en Sistemas en el 5°
        cuatrimestre. En esta aplicación muestro información personal y
        evidencias de prácticas realizadas.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('FoodFav')}
      >
        <Text style={styles.buttonText}>Comidas favoritas</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('MoviesFav')}
      >
        <Text style={styles.buttonText}>Películas favoritas</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.backButton]}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.buttonText}>Volver a Home</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4A5568',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#E2E8F0',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
    backgroundColor: '#63B3ED',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 200,
  },
  backButton: {
    backgroundColor: '#F56565',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});