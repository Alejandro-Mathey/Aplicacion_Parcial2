import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function FoodFavScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Mis comidas favoritas</Text>
      <Text style={styles.description}>
        A continuación algunas de mis comidas favoritas. ¡Buen provecho!
      </Text>
      <Image
        source={{
          uri: 'https://www.cocinadelirante.com/sites/default/files/images/2024/04/espagueti-verde-con-chile-jalapeno-cremoso-y-picoso.jpg',
        }}
        style={styles.image}
      />
      <Image
        source={{
          uri: 'https://i.ytimg.com/vi/sB79h5Msups/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLD2MYibnua8thmLe34sN8PeOKt8_A',
        }}
        style={styles.image}
      />
      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrlKqY7rXcUbsi-YoUdUZf50pf6s3xjZCqxg&s',
        }}
        style={styles.image}
      />

      <TouchableOpacity
        style={[styles.button, styles.backButton]}
        onPress={() => navigation.navigate('AboutMe')}
      >
        <Text style={styles.buttonText}>Volver a Acerca de mí</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#2D3748',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
    marginTop: 16,
  },
  description: {
    fontSize: 16,
    color: '#E2E8F0',
    textAlign: 'center',
    marginBottom: 20,
  },
  image: {
    width: 300,
    height: 200,
    marginVertical: 10,
    borderRadius: 12,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#63B3ED',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    minWidth: 220,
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