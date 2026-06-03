
import React from 'react';
import { StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login, { CadastroScreen } from './src/screens/login/login';
import Home    from './src/screens/home/home';
import Acoes   from './src/screens/acoes/acoes';
import Perfil  from './src/screens/perfil/perfil';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Cadastro"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen 
          name="Login" 
          component={Login}
          options={{ animationEnabled: false }}
        />
        <Stack.Screen 
          name="Cadastro" 
          component={CadastroScreen}
          options={{ animationEnabled: false }}
        />
        <Stack.Screen 
          name="Home" 
          component={Home}
          options={{ animationEnabled: false }}
        />
        <Stack.Screen 
          name="Acoes" 
          component={Acoes}
          options={{ animationEnabled: false }}
        />
        <Stack.Screen 
          name="Perfil" 
          component={Perfil}
          options={{ animationEnabled: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
});
