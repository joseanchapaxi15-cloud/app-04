import { Alert, StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function tarjeta1(props:any) {

     //console.log(props.datos.id)
    function mensaje(name:string,mensaje:string){

        Alert.alert(name,mensaje)
    }
  return (
    <View>
      <Text>tarjeta1</Text>
    </View>
  )
}

const styles = StyleSheet.create({})