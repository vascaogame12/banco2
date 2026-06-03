import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { TrendingUp } from 'lucide-react-native';

export default function AcoesScreen({ navigation }) {
  const [acoes] = useState([
    { id: 1, nome: 'PETR4', preço: 28.50, variação: 2.5 },
    { id: 2, nome: 'VALE3', preço: 65.30, variação: -1.2 },
    { id: 3, nome: 'ITUB4', preço: 31.40, variação: 1.8 },
  ]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <TrendingUp size={24} color="#C9A84C" strokeWidth={2} />
        </View>
        <Text style={styles.title}>Minhas Ações</Text>
      </View>

      {acoes.map((acao) => (
        <TouchableOpacity key={acao.id} style={styles.acaoCard}>
          <View style={styles.acaoInfo}>
            <Text style={styles.acaoNome}>{acao.nome}</Text>
            <Text style={styles.acaoPreço}>R$ {acao.preço.toFixed(2)}</Text>
          </View>
          <Text
            style={[
              styles.acaoVariacao,
              acao.variação >= 0
                ? styles.acaoVariacaoPositiva
                : styles.acaoVariacaoNegativa,
            ]}
          >
            {acao.variação >= 0 ? '+' : ''}{acao.variação}%
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerIcon: {
    marginRight: 12,
  },
  title: {
    color: '#C9A84C',
    fontSize: 24,
    fontWeight: '800',
  },
  acaoCard: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2E2E2E',
  },
  acaoInfo: {
    flex: 1,
  },
  acaoNome: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  acaoPreço: {
    color: '#A0A0A0',
    fontSize: 14,
  },
  acaoVariacao: {
    fontSize: 14,
    fontWeight: '700',
  },
  acaoVariacaoPositiva: {
    color: '#4CAF50',
  },
  acaoVariacaoNegativa: {
    color: '#F44336',
  },
});
