import React, {useState} from 'react'
import { StyleSheet, Text, View,Animated, Dimensions, ImageBackground, TextInput, Button, Alert, Switch, ScrollView  } from 'react-native'

export default function Examen(){
    const [showMain, setShowMain]=useState (false)

    const Articulos=[
        {id:1},
        {id:2},
        {id:3},
    ]
    const SimpleHeader=()=>{

            return(
    <View style ={styles.header}>
      <Text style={styles.title}>Articulos</Text>
    </View>

            )
    }
    const SimpleScrollView = () => {
  return (
    <View>
        <View style={StyleSheet.container}>
            <View>
                <Text>Noticias deportivas "el gran tazon" </Text>
            </View>
            <Button onPress={()=>set}             ></Button>
             
             </View>
      <SimpleHeader/>
      <ScrollView 
      showVerticalScrollIndicator={false}
      >
        {DATA.map(val => {
          return (
            <View style={styles.card} key = {val.id}>
              <Text style={styles.subtitle}> Articulo</Text>
            </View>
          );
        })}
    </ScrollView>
  </View>
  );    






}

const styles = StyleSheet.create({
  header: {
    height: 120,
    backgroundColor: '#020f45ff',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 25,
  },
  title: {
    color: '#6d5454ff',
    fontWeigt: 'bold',
    fontSize: 20,
  },
  card: {
    height: 100,
    backgroundColor: '#2e0d59ff',
    marginTop: 10, 
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 10,
  },
  subtitle: {
    color: '#181D31',
    fontWeight: 'bold',
  },
  container:{
    
    height: 100,
    backgroundColor: '#0de8bcff',
    marginTop: 10, 
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 15,

  },

});
}