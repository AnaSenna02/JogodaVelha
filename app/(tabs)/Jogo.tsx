import React, { useState } from 'react';
import { router } from 'expo-router';
import { View, Text, StyleSheet, TouchableOpacity, ImageBackground, Modal } from 'react-native';

export default function Jogo() {
  const [tabuleiro, setTabuleiro] = useState(Array(9).fill(null));
  const [jogadorAtual, setJogadorAtual] = useState('X');
  const [mensagem, setMensagem] = useState('');
  const [corMensagem, setCorMensagem] = useState('black');
  const [modalVisible, setModalVisible] = useState(false); 

  const [vitoriasX, setVitoriasX] = useState(0);
  const [vitoriasO, setVitoriasO] = useState(0);

  const vermelho = '#FF0000';
  const preto = '#000000';

  const trocarBotao = (indice) => {
    if (tabuleiro[indice] !== null || mensagem !== '') return;

    const novoTabuleiro = [...tabuleiro];
    novoTabuleiro[indice] = jogadorAtual;
    setTabuleiro(novoTabuleiro);

    const vencedor = verificarVencedor(novoTabuleiro);
    if (vencedor) {
      setMensagem(`Jogador ${vencedor} venceu!`);
      setCorMensagem(vencedor === 'X' ? preto : vermelho);
      setModalVisible(true);

      if (vencedor === 'X') {
        setVitoriasX(vitoriasX + 1);
      } else {
        setVitoriasO(vitoriasO + 1);
      }
      return;
    }

    if (novoTabuleiro.every((celula) => celula !== null)) {
      setMensagem('Empate!');
      setCorMensagem('black');
      setModalVisible(true);
      return;
    }

    setJogadorAtual(jogadorAtual === 'X' ? 'O' : 'X');
  };

  const jogarNovamente = () => {
    setTabuleiro(Array(9).fill(null));
    setJogadorAtual('X');
    setMensagem('');
    setCorMensagem('black');
    setModalVisible(false);
  };

  const resetarJogo = () => {
    jogarNovamente();
    setVitoriasX(0);
    setVitoriasO(0);
  };

  const goIndex = () => {
    setModalVisible(false); // Adicione esta linha para fechar o modal
    resetarJogo();
    router.push('/'); 
  };

  const verificarVencedor = (tabuleiro) => {
    const combinacoesVitoria = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < combinacoesVitoria.length; i++) {
      const [a, b, c] = combinacoesVitoria[i];
      if (tabuleiro[a] && tabuleiro[a] === tabuleiro[b] && tabuleiro[a] === tabuleiro[c]) {
        return tabuleiro[a];
      }
    }
    return null;
  };

  return (
    <ImageBackground
      source={require('../../assets/images/fundoinicial.jpg')}
      style={styles.fundo}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.titulo}>JOGO DA VELHA</Text>

        <View style={styles.placar}>
          <View style={styles.jogadorContainer}>
            <View style={styles.bola} />
            <View style={styles.label}>
              <Text style={styles.textoLabel}>BOLINHA: {vitoriasO}</Text>
            </View>
          </View>

          <View style={styles.jogadorContainer}>
            <Text style={styles.xis}>X</Text>
            <View style={styles.label}>
              <Text style={styles.textoLabel}>XIS: {vitoriasX}</Text>
            </View>
          </View>
        </View>

        <View style={styles.tabuleiro}>
          {tabuleiro.map((valor, index) => (
            <TouchableOpacity key={index} style={styles.celula} onPress={() => trocarBotao(index)}>
              <Text style={[styles.textoCelula, { color: valor === 'X' ? preto : vermelho }]}>
                {valor}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Modal animationType="fade" transparent={true} visible={modalVisible}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalBox}>
              <Text style={[styles.mensagemTexto, { color: corMensagem }]}>
                {mensagem}
              </Text>

              <TouchableOpacity style={styles.botaoMensagem} onPress={jogarNovamente}>
                <Text style={styles.botaoMensagemTexto}>Jogar novamente</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.botaoMensagem} onPress={resetarJogo}>
                <Text style={styles.botaoMensagemTexto}>Reiniciar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.botaoMensagem, { backgroundColor: '#f3d18a' }]} onPress={goIndex}>
                <Text style={[styles.botaoMensagemTexto, { color: '#000' }]}>Sair</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>

        <TouchableOpacity style={styles.resetBtn} onPress={resetarJogo}>
          <Text style={styles.textoReset}>Resetar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  fundo: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  tabuleiro: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 300,
    height: 300,
    justifyContent: 'center',
  },
  celula: {
    width: 90,
    height: 90,
    margin: 4,
    borderWidth: 2,
    borderColor: '#ccc',
    borderRadius: 15,
    backgroundColor: '#ffffffcc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCelula: {
    fontSize: 45,
    fontWeight: 'bold',
  },
  mensagem: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 20,
  },
  resetBtn: {
    flex: 0,
    marginTop: 10,
    backgroundColor: '#f3d18a',
    paddingVertical: 15,
    paddingHorizontal: 30,
    justifyContent: 'center',
    borderRadius: 15,
  },
  textoReset: {
    fontSize: 18,
    color: '#000',
    fontWeight: 'bold',
  },
  placar: {
    alignItems: 'center',
    marginBottom: 20,
  },
  jogadorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  bola: {
    width: 30,
    height: 30,
    backgroundColor: '#FF0000',
    borderRadius: 15,
    marginRight: 10,
  },
  xis: {
    fontSize: 32,
    color: '#000000',
    fontWeight: 'bold',
    marginRight: 10,
  },
  label: {
    backgroundColor: '#f3d18a',
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  textoLabel: {
    fontStyle: 'italic',
    fontWeight: '600',
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#FF8C00',
    padding: 25,
    borderRadius: 10,
    alignItems: 'center',
    width: 280,
  },
  mensagemTexto: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  botaoMensagem: {
    backgroundColor: '#f3d18a',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 10,
    width: '100%',
    alignItems: 'center',
  },
  botaoMensagemTexto: {
    color: '#000',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
