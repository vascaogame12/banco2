import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import Menu   from '../../components/menu/menu';
import Nav    from '../../components/navegacao/nav';
import Rodape from '../../components/rodape/rodape';

export default function HomeScreen({ navigation }) {
  const [telaAtiva, setTelaAtiva] = useState('Home');

  return (
    <SafeAreaView style={styles.container}>
      <Menu
        nomeUsuario="João"
        temNotificacao={true}
        onNotificacao={() => console.log('notificações')}
        onPerfil={() => navigation?.navigate('Perfil')}
      />

      <ScrollView style={styles.conteudo} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Bem-vindo ao Banco</Text>
          <Text style={styles.subtitle}>Gerencie seus investimentos</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Saldo Disponível</Text>
          <Text style={styles.cardValue}>R$ 10.000,00</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Investimentos</Text>
          <Text style={styles.cardValue}>R$ 5.000,00</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Ganho do Mês</Text>
          <Text style={styles.cardValueGain}>+R$ 250,00</Text>
        </View>
      </ScrollView>

      <Nav
        telaAtiva={telaAtiva}
        onNavegar={(tela) => {
          setTelaAtiva(tela);
          navigation?.navigate(tela);
        }}
      />

      <Rodape
        onTermos={() => console.log('termos')}
        onPrivacidade={() => console.log('privacidade')}
        versao="1.0.0"
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  conteudo: {
    flex: 1, 
    padding: 20,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    color: '#C9A84C',
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 8,
  },
  subtitle: {
    color: '#A0A0A0',
    fontSize: 14,
  },
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  cardTitle: {
    color: '#A0A0A0',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  cardValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  cardValueGain: {
    color: '#4CAF50',
    fontSize: 20,
    fontWeight: '700',
  },
});
