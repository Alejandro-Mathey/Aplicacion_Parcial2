import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';

export default function MoviesFavScreen({ navigation }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Mis películas favoritas</Text>
      <Text style={styles.description}>
        Aquí algunas de mis películas favoritas. Disfrútalas.
      </Text>
      <Image
        source={{
          uri: 'https://elcomercio.pe/resizer/v2/4G5JPOUXFZHUVDQLRDEN76PQRU.jpg?auth=1a73ae577f70f49e0752413f342f00abe2482b987e1dcf351038ccc2d7e7376c&width=1200&height=800&quality=75&smart=true',
        }}
        style={styles.image}
      />
      <Image
        source={{
          uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvef1pyXINBjhcL0i1TQazzPi64Ouoma2x8A&s',
        }}
        style={styles.image}
      />
      <Image
        source={{
          uri: 'https://m.media-amazon.com/images/I/71dK4mbeI1L._AC_UF894,1000_QL80_.jpg',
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
    backgroundColor: '#1A202C',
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