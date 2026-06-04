import { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, SafeAreaView } from 'react-native';


type Estado = {
  id: number;
  sigla: string;
  nome: string;
}

export default function App() {
  const [estados, setEstados] = useState<Estado[]>([]);
  const [loading, setLoading] = useState<boolean>(true);


  async function carregarEstados() {
    setLoading(true);
    try {

      const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados');
      const data = await response.json();
      

      const estadosOrdenados = data.sort((a: Estado, b: Estado) => a.nome.localeCompare(b.nome));
      
      setEstados(estadosOrdenados);
    } catch (error) {
      console.log("Erro ao buscar os estados: ", error);
    } finally {
      setLoading(false);
    }
  }


  useEffect(() => {
    carregarEstados();
  }, []);


  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.loadingText}>Buscando estados do Brasil...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Estados Brasileiros</Text>
      
      <FlatList
        data={estados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.siglaContainer}>
              <Text style={styles.siglaText}>{item.sigla}</Text>
            </View>
            <Text style={styles.nomeText}>{item.nome}</Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f4f5',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#333'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#111'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  siglaContainer: {
    backgroundColor: '#0066cc',
    borderRadius: 50,
    width: 45,
    height: 45,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  siglaText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  nomeText: {
    fontSize: 18,
    color: '#333',
    fontWeight: '500'
  }
});
