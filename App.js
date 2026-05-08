import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

export default function App() {
  const [poke, setPoke] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarPoke() {

    setPokemon(null);
    setLoading(true);

    try {
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${poke}`);
      const dados = await resposta.json();

      if (!resposta.ok) {
        Alert.alert('Pokemon não encontrado');
        return;
      }

      setPokemon(dados);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível conectar. Verifique sua internet.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>POKEDEX do MURILO</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome de algum pokemon"
        value={poke}
        onChangeText={setPoke}
        keyboardType="utf-8" 
      />

      <TouchableOpacity style={styles.botao} onPress={buscarPoke}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#9C27B0" style={{ marginTop: 24 }} />}

      {pokemon && (
        <View style={styles.resultado}>
          <Text style={styles.item}>Nome do pokemon: {pokemon.name}</Text>
          <Text style={styles.item}>Altura: {pokemon.height}</Text>
          <Text style={styles.item}>Peso: {pokemon.weight}</Text>
          <Image
            source={{ uri: pokemon.sprites.front_default }}
            style={{ width: 100, height: 100, alignSelf: 'center' }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    backgroundColor: '#1A1A1A',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 32,
    color: '#9C27B0',
  },
  input: {
    borderWidth: 1,
    borderColor: '#666',
    borderRadius: 8,
    padding: 12,
    fontSize: 18,
    backgroundColor: '#333',
    color: '#fff',
    placeholderTextColor: '#ccc',
    marginBottom: 12,
  },
  botao: {
    backgroundColor: '#4A148C',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold'
  },
  resultado: {
    marginTop: 32,
    backgroundColor: '#2E2E2E',
    borderRadius: 8,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#9C27B0'
  },
  item: {
    fontSize: 16,
    color: '#fff'
  }
});
