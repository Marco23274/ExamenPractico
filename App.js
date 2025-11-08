import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, Button, Alert, Switch, ScrollView } from 'react-native';

export default function App() {
  const categorias = [  
    {
      name: 'Deportes',
      articulo: [
        {
          id: 1,
          title: 'Las chivas pierden contra Mazatlan',
          date: '10/03/2025',
          summary:'En el partido jugado este 10 de marzo las Chivas perdieron tras jugar un partido contra Mazatlan'
        },
        {
          id: 2,
          title: 'Ejercicio para todos',
          date: '21/03/2025',
          summary: 'Rutinas sencillas para mantenerte activo sin importar tu edad, el futbol es una eleccion popular estos dias, Animate a probarlo',

        },
      ],
    },
    {
    name :'Farandula',
    articulo:[
        {
          id: 3,
          title: 'Lalo Garza cobra como Mario Castañeda',
          date: '12/05/2025',
          summary:'El famoso doblador empieza a cobrar por saludos como Mario Castañeda'
        },
        {
          id: 4,
          title: 'Ejercicio para todos',
          date: '21/03/2025',
          summary: 'Rutinas sencillas para mantenerte activo sin importar tu edad, el futbol es una eleccion popular estos dias, Animate a probarlo',

        },
      ],
    },
    ]
    };

  const [leerMasId, setLeerMasId] = useState(null);

  const handleLeerMas = (articulo) => {
    setLeerMasId(articulo.id);
    Alert.alert(
      articulo.title,
      '',
      [
        { text: 'Compartir', onPress: () => {} },
        { text: 'Guardar', onPress: () => {} },
        { text: 'Cerrar', style: 'cancel' },
      ],
      { cancelable: true }
    );
  ;

  return (
    <View style={{ flex: 1, backgroundColor: '#060d54ff' }}>
      <View style={styles.header}>
        <Text style={styles.title}>Mi Portal de Noticias</Text>
      </View>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        {categorias.map((cat) => (
          <View key={cat.name} style={styles.section}>
            <Text style={styles.sectionTitle}>{cat.name}</Text>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              {cat.articulo.map((art) => (
                <View style={styles.card} key={art.id}>
                  <Image source={{ uri: art.image }} style={styles.cardImage} />
                  <Text style={styles.cardTitle}>{art.title}</Text>
                  <Text style={styles.cardDate}>{art.date}</Text>
                  <Text style={styles.cardSummary}>{art.summary}</Text>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 5 }}>
                    <Switch
                      value={leerMasId === art.id}
                      onValueChange={() => handleLeerMas(art)}
                    />
                    <Text style={{ marginLeft: 5 }}>Leer más</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 100,
    backgroundColor: '#020f45ff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 25,
    borderBottomWidth: 2,
    borderBottomColor: '#eee',
  },
  title: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 24,
  },
  section: {
    marginVertical: 15,
    paddingHorizontal: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#020f45ff',
    marginBottom: 10,
  },
  card: {
    width: 170,
    backgroundColor: '#2e0d59ff',
    borderRadius: 10,
    padding: 10,
    marginHorizontal: 5,
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  cardImage: {
    width: 140,
    height: 80,
    borderRadius: 8,
    marginBottom: 8,
  },
  cardTitle: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 2,
    textAlign: 'center',
  },
  cardDate: {
    color: '#ccc',
    fontSize: 12,
    marginBottom: 2,
  },
  cardSummary: {
    color: '#fff',
    fontSize: 13,
    marginBottom: 2,
    textAlign: 'center',

  container: {
    flex: 1,
    backgroundColor: "#007bffff",
    justifyContent: "center",
    alignItems: "center",
  },
  loader: {
    width: 60,
    height: 6,
    backgroundColor: "#fff",
    borderRadius: 3,
  },
  logoImage: {
    width: 300,
    height: 300,
    marginBottom: 5,
  },
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: '90%',
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    padding: 20,
    borderRadius: 10,
  },
  text: {
    color: "white",
    fontSize: 24,
    marginBottom: 10,
    textAlign: "center",
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: "#fff",
    marginBottom: 12,
    textAlign: 'center'
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#a47bf7ff',
    padding: 12,
    borderRadius: 9,
    backgroundColor: "#fff",
    marginBottom: 10,
  },
  mensaje: {
    marginTop: 20,
    fontSize: 18,
    color: '#e431f1ff',
    textAlign: 'center'
  },
  button: {
    width: '100%',
    marginTop: 8,
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  termsText: {
    color: "#fff",
    marginLeft: 10,
  },

}});
