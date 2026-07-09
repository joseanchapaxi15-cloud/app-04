import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function ListaScreen() {

const [datos, setdatos] = useState([])

useEffect(() => {
  cargarDatos()
  //console.log(datos);
}, [])


 async function cargarDatos(){
        const resp = await fetch('https://jritsqmet.github.io/web-api/video_juegos.json');
      const json = await resp.json();
      setdatos(json.videojuegos);
    }

type juego={
    titulo: String
    precio: number
}
    
  return (
    <View>
      <Text>ListaScreen</Text>
      <FlatList data={datos}
            renderItem={({item}:{item:juego})=>
          <Text>{item.titulo}</Text>
          }/>
    </View>
  )
}

const styles = StyleSheet.create({})