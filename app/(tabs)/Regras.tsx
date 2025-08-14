import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Regras() {
  const navigation = useNavigation();

  return (
    <View style={styles.background}>
      {/* Botão de voltar */}
      <TouchableOpacity style={styles.botaoVoltar} onPress={() => navigation.goBack()}>
        <Text style={styles.botaoTexto}>←</Text>
      </TouchableOpacity>

      <View style={styles.card}>
        <Text style={styles.titulo}>REGRAS</Text>
        <ScrollView>
          <Text style={styles.item}>
            <Text style={styles.bold}>1. Tabuleiro:</Text> O jogo é jogado em um tabuleiro 3×3, com nove espaços disponíveis.
          </Text>
          <Text style={styles.item}>
            <Text style={styles.bold}>2. Símbolos:</Text> Um jogador usa o símbolo "X" e o outro usa o símbolo "O".
          </Text>
          <Text style={styles.item}>
            <Text style={styles.bold}>3. Turnos:</Text> Os jogadores alternam as jogadas, marcando um espaço vazio por vez com seu símbolo.
          </Text>
          <Text style={styles.item}>
            <Text style={styles.bold}>4. Objetivo:</Text> O jogador que conseguir alinhar três símbolos iguais na horizontal, vertical ou diagonal vence o jogo.
          </Text>
          <Text style={styles.item}>
            <Text style={styles.bold}>5. Empate:</Text> Se todas as nove casas forem preenchidas e nenhum jogador conseguir alinhar três símbolos, o jogo termina em empate, conhecido como "velha".
          </Text>
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: '#D3542B',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoVoltar: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 2,
    borderRadius: 20,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
  },
  botaoTexto: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  card: {
    backgroundColor: '#FFF7E6',
    borderRadius: 18,
    padding: 20,
    marginHorizontal: 20,
    width: '90%',
    elevation: 4,
    marginTop: 60,
    marginBottom: 40,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    alignSelf: 'center',
    marginBottom: 16,
    fontStyle: 'italic',
  },
  item: {
    fontSize: 16,
    marginBottom: 12,
    textAlign: 'justify',
  },
  bold: {
    fontWeight: 'bold',
  },
});