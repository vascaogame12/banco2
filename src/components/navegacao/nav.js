import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function Nav({ telaAtiva, onNavegar }) {
  const telas = [
    { nome: 'Home', icon: '🏠' },
    { nome: 'Acoes', icon: '📈' },
  ];

  return (
    <View style={styles.container}>
      {telas.map((tela) => (
        <TouchableOpacity
          key={tela.nome}
          style={[
            styles.navItem,
            telaAtiva === tela.nome && styles.navItemActive,
          ]}
          onPress={() => onNavegar(tela.nome)}
        >
          <Text style={styles.icon}>{tela.icon}</Text>
          <Text
            style={[
              styles.label,
              telaAtiva === tela.nome && styles.labelActive,
            ]}
          >
            {tela.nome}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#1A1A1A',
    borderTopWidth: 1,
    borderTopColor: '#2E2E2E',
    paddingVertical: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
  },
  navItemActive: {
    borderTopWidth: 3,
    borderTopColor: '#C9A84C',
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
  },
  label: {
    color: '#A0A0A0',
    fontSize: 12,
    fontWeight: '600',
  },
  labelActive: {
    color: '#C9A84C',
  },
});
