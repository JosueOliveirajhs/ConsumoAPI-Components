import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import {
  Card,
  Title,
  Paragraph,
  ActivityIndicator,
  Button,
  Appbar,
  Text,
  Chip,
} from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { api } from '../servicos/Api';
import { ParametrosNavegacao, Estado } from '../tipos/navegacao';

type NavegacaoTelaEstados = StackNavigationProp<ParametrosNavegacao, 'Estados'>;

type Props = {
  navigation: NavegacaoTelaEstados;
  route: RouteProp<ParametrosNavegacao, 'Estados'>;
};

const TelaEstados: React.FC<Props> = ({ navigation }) => {
  const [estados, setEstados] = useState<Estado[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [atualizando, setAtualizando] = useState<boolean>(false);

  const buscarEstados = async () => {
    try {
      const dadosEstados = await api.obterEstados();
      setEstados(dadosEstados);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível carregar a lista de estados');
      console.error(erro);
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  };

  useEffect(() => {
    buscarEstados();
  }, []);

  const handleAtualizar = () => {
    setAtualizando(true);
    buscarEstados();
  };

  const handlePressionarEstado = (estado: Estado) => {
    navigation.navigate('Municipios', { estado });
  };

  const obterCorRegiao = (regiao: string) => {
    const cores = {
      'Norte': '#4CAF50',
      'Nordeste': '#FF9800',
      'Centro-Oeste': '#9C27B0',
      'Sudeste': '#2196F3',
      'Sul': '#F44336'
    };
    return cores[regiao as keyof typeof cores] || '#757575';
  };

  if (carregando) {
    return (
      <View style={estilos.centralizado}>
        <ActivityIndicator size="large" />
        <Text style={estilos.textoCarregando}>Carregando estados...</Text>
      </View>
    );
  }

  return (
    <View style={estilos.container}>
      <Appbar.Header>
        <Appbar.Content title="Estados Brasileiros" />
        <Appbar.Action icon="refresh" onPress={handleAtualizar} />
      </Appbar.Header>

      <ScrollView style={estilos.rolagem}>
        <View style={estilos.infoContainer}>
          <Text style={estilos.totalEstados}>
            Total de {estados.length} estados encontrados
          </Text>
        </View>

        {estados.map((estado) => (
          <Card
            key={estado.id}
            style={estilos.cartao}
            onPress={() => handlePressionarEstado(estado)}
          >
            <Card.Content>
              <View style={estilos.cabecalhoCartao}>
                <Title style={estilos.nomeEstado}>{estado.nome}</Title>
                <Chip 
                  mode="outlined" 
                  style={estilos.chipSigla}
                  textStyle={estilos.textoChipSigla}
                >
                  {estado.sigla}
                </Chip>
              </View>
              
              <View style={estilos.infoEstado}>
                <Chip
                  mode="flat"
                  style={[
                    estilos.chipRegiao,
                    { backgroundColor: obterCorRegiao(estado.regiao.nome) }
                  ]}
                  textStyle={estilos.textoChipRegiao}
                >
                  {estado.regiao.nome}
                </Chip>
                
                <Paragraph style={estilos.textoRegiao}>
                  Região {estado.regiao.nome} ({estado.regiao.sigla})
                </Paragraph>
              </View>
            </Card.Content>
            <Card.Actions>
              <Button 
                mode="contained" 
                onPress={() => handlePressionarEstado(estado)}
                icon="city"
                style={estilos.botao}
              >
                Ver Municípios
              </Button>
            </Card.Actions>
          </Card>
        ))}
      </ScrollView>

      {atualizando && (
        <View style={estilos.indicadorAtualizacao}>
          <ActivityIndicator size="small" />
          <Text style={estilos.textoAtualizacao}>Atualizando...</Text>
        </View>
      )}
    </View>
  );
};

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  rolagem: {
    flex: 1,
    padding: 16,
  },
  cartao: {
    marginBottom: 16,
    elevation: 4,
  },
  cabecalhoCartao: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  nomeEstado: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  chipSigla: {
    backgroundColor: '#1976D2',
  },
  textoChipSigla: {
    color: 'white',
    fontWeight: 'bold',
  },
  infoEstado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexWrap: 'wrap',
  },
  chipRegiao: {
    marginRight: 8,
  },
  textoChipRegiao: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  textoRegiao: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoCarregando: {
    marginTop: 16,
    fontSize: 16,
  },
  indicadorAtualizacao: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  textoAtualizacao: {
    marginLeft: 8,
    fontSize: 14,
  },
  infoContainer: {
    marginBottom: 16,
    padding: 12,
    backgroundColor: '#E3F2FD',
    borderRadius: 8,
  },
  totalEstados: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1976D2',
    textAlign: 'center',
  },
  botao: {
    borderRadius: 8,
  },
});

export default TelaEstados;