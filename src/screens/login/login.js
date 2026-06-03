import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from 'react-native';

import { User, Mail, CreditCard, Smartphone } from 'lucide-react-native';

import styles, { COLORS } from './styles';
import Texto from './components/texto';
import Senha from './components/senha';
import Pais from './components/pais';
import Botao from './components/botao';


const apenasNumeros = (text) => {
  return text.replace(/\D/g, '');
};

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleEntrar = () => {
    console.log({ email, senha });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.title}>
            Bem-vindo de <Text style={styles.titleAccent}>volta</Text>
          </Text>
          <Text style={styles.subtitle}>
            Faça login para acessar sua conta.
          </Text>
        </View>

        <View style={styles.dividerGold} />

        <Texto
          label="E-mail"
          required
          IconComponent={Mail}
          placeholder="Digite o seu melhor e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <Senha value={senha} onChangeText={setSenha} />

        <Botao titulo="Entrar" onPress={handleEntrar} />

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Não tem conta?</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Cadastro')}>
            <Text style={styles.loginLink}>Criar conta</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [celular, setCelular] = useState('');
  const [senha, setSenha] = useState('');

  const handleComecar = () => {
    console.log({ nome, email, cpf, celular, senha });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerContainer}>
          <Text style={styles.title}>
            Abra sua <Text style={styles.titleAccent}>conta</Text>
          </Text>
        </View>

        <View style={styles.dividerGold} />

        <Texto
          label="Nome completo"
          required
          IconComponent={User}
          placeholder="Digite o nome completo"
          value={nome}
          onChangeText={setNome}
        />

        <Texto
          label="E-mail"
          required
          IconComponent={Mail}
          placeholder="Digite o seu melhor e-mail"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        
        <Texto
          label="CPF"
          IconComponent={CreditCard}
          placeholder="Digite seu CPF"
          value={cpf}
          onChangeText={(t) => setCpf(apenasNumeros(t))}
          keyboardType="numeric"
        />

        <Pais onPress={() => console.log('Abrir seletor de país')} />

        
        <Texto
          label="Celular"
          IconComponent={Smartphone}
          placeholder="Digite seu número"
          value={celular}
          onChangeText={(t) => setCelular(apenasNumeros(t))}
          keyboardType="phone-pad"
        />

        <Senha value={senha} onChangeText={setSenha} />

        <Botao titulo="Começar" onPress={handleComecar} />

        <View style={styles.loginRow}>
          <Text style={styles.loginText}>Já tem uma conta?</Text>
          <TouchableOpacity onPress={() => navigation?.navigate('Login')}>
            <Text style={styles.loginLink}>Entrar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}