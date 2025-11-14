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
  Chip,
  Divider,
  Button,
  List,
  Text,
  Appbar,
} from 'react-native-paper';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { api } from '../servicos/Api';
import { ParametrosNavegacao, Municipio, Estado } from '../tipos/navegacao';

type NavegacaoTelaMunicipios = StackNavigationProp<ParametrosNavegacao, 'Municipios'>;
type RotaTelaMunicipios = RouteProp<ParametrosNavegacao, 'Municipios'>;

type Props = {
  navigation: NavegacaoTelaMunicipios;
  route: RotaTelaMunicipios;
};

const TelaMunicipios: React.FC<Props> = ({ route, navigation }) => {
  const { estado } = route.params;
  const [municipios, setMunicipios] = useState<Municipio[]>([]);
  const [carregando, setCarregando] = useState<boolean>(true);
  const [informacoesEstado, setInformacoesEstado] = useState<any>(null);

  useEffect(() => {
    navigation.setOptions({ title: `Municípios - ${estado.sigla}` });

    const buscarDados = async () => {
      try {
        setCarregando(true);
        const [dadosMunicipios, dadosEstado] = await Promise.all([
          api.obterMunicipiosPorEstado(estado.sigla),
          api.obterInformacoesEstado(estado.sigla),
        ]);
        
        setMunicipios(dadosMunicipios);
        setInformacoesEstado(dadosEstado);
      } catch (erro) {
        Alert.alert('Erro', 'Não foi possível carregar a lista de municípios');
        console.error(erro);
      } finally {
        setCarregando(false);
      }
    };

    buscarDados();
  }, [estado, navigation]);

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
        <Paragraph>Carregando municípios...</Paragraph>
      </View>
    );
  }

  return (
    <View style={estilos.container}>
      <Appbar.Header>
        <Appbar.BackAction onPress={() => navigation.goBack()} />
        <Appbar.Content title={`Municípios - ${estado.sigla}`} />
      </Appbar.Header>

      <ScrollView style={estilos.rolagem}>
        {/* Informações do Estado */}
        <Card style={estilos.cartaoInfo}>
          <Card.Content>
            <Title style={estilos.tituloEstado}>{estado.nome}</Title>
            
            <View style={estilos.chipsContainer}>
              <Chip 
                mode="outlined" 
                style={estilos.chipSigla}
                textStyle={estilos.textoChipSigla}
              >
                {estado.sigla}
              </Chip>
              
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
            </View>

            <Divider style={estilos.divisor} />

            <View style={estilos.infoContainer}>
              <Text style={estilos.totalMunicipios}>
                {municipios.length} municípios encontrados
              </Text>
              <Text style={estilos.infoRegiao}>
                Região: {estado.regiao.nome} ({estado.regiao.sigla})
              </Text>
            </View>
          </Card.Content>
        </Card>

        {/* Lista de Municípios */}
        <Card style={estilos.cartaoMunicipios}>
          <Card.Content>
            <Title style={estilos.tituloLista}>Lista de Municípios</Title>
            <Divider style={estilos.divisor} />
            
            {municipios.map((municipio, index) => (
              <View key={municipio.id}>
                <List.Item
                  title={municipio.nome}
                  description={`Código IBGE: ${municipio.id}`}
                  left={props => (
                    <List.Icon 
                      {...props} 
                      icon="map-marker" 
                      color="#1976D2"
                    />
                  )}
                  right={props => (
                    <Chip 
                      mode="outlined" 
                      style={estilos.chipNumero}
                    >
                      #{index + 1}
                    </Chip>
                  )}
                  style={estilos.itemLista}
                />
                {index < municipios.length - 1 && <Divider />}
              </View>
            ))}
          </Card.Content>
        </Card>

        <View style={estilos.acoes}>
          <Button
            mode="contained"
            icon="arrow-left"
            onPress={() => navigation.goBack()}
            style={estilos.botao}
          >
            Voltar para Estados
          </Button>
        </View>
      </ScrollView>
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
  cartaoInfo: {
    marginBottom: 16,
    elevation: 4,
  },
  cartaoMunicipios: {
    marginBottom: 16,
    elevation: 4,
  },
  tituloEstado: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  chipsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  chipSigla: {
    backgroundColor: '#1976D2',
  },
  textoChipSigla: {
    color: 'white',
    fontWeight: 'bold',
  },
  chipRegiao: {
    marginRight: 8,
  },
  textoChipRegiao: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  divisor: {
    marginVertical: 12,
  },
  infoContainer: {
    alignItems: 'center',
  },
  totalMunicipios: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 4,
  },
  infoRegiao: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  tituloLista: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  itemLista: {
    paddingVertical: 8,
  },
  chipNumero: {
    alignSelf: 'center',
  },
  centralizado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  acoes: {
    marginTop: 8,
    marginBottom: 24,
  },
  botao: {
    borderRadius: 8,
    paddingVertical: 6,
  },
});

export default TelaMunicipios;