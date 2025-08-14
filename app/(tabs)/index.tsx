import React from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Inicial() {
  const navigation = useNavigation();

  return (
    <ImageBackground
      source={require('../../assets/images/fundoinicial.jpg')}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>JOGO DA VELHA</Text>
        <View style={styles.grid}>
          <View style={[styles.linha, { top: '33%' }]} />
          <View style={[styles.linha, { top: '66%' }]} />
          <View style={[styles.linhaVertical, { left: '33%' }]} />
          <View style={[styles.linhaVertical, { left: '66%' }]} />
        </View>
       <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Jogo')}
        >
          <Text style={styles.buttonText}>INICIAR</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.regrasbutton}
          onPress={() => navigation.navigate('Regras')}
        >
          <Text style={styles.regrasdojogo}>REGRAS DO JOGO</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  grid: {
    width: 200,
    height: 200,
    marginBottom: 30,
  },
  linha: {
    width: '100%',
    height: 2,
    backgroundColor: '#000',
  },
  linhaVertical: {
    position: 'absolute',
    height: '100%',
    width: 2,
    backgroundColor: '#000',
  },
  button: {
    backgroundColor: '#F8DF99',
    paddingVertical: 10,
    borderRadius: 20, 
    width: 150,
    alignItems: 'center',
    
  },
  buttonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#111',
    textAlign: 'center',
  },
  regrasbutton: {
    padding: 12,
    borderRadius: 8,
    },
  regrasdojogo: {
    fontSize: 16,
    color: 'orange',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});