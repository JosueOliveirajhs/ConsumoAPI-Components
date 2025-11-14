import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import TelaEstados from './src/telas/TelaEstados';
import TelaMunicipios from './src/telas/TelaMunicipios';
import { ParametrosNavegacao } from './src/tipos/navegacao';

const Stack = createStackNavigator<ParametrosNavegacao>();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Estados">
          <Stack.Screen 
            name="Estados" 
            component={TelaEstados}
            options={{ title: 'Estados Brasileiros' }}
          />
          <Stack.Screen 
            name="Municipios" 
            component={TelaMunicipios}
            options={{ title: 'Municípios' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}