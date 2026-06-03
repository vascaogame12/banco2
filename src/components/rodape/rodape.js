import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function Rodape({ onTermos, onPrivacidade, versao }) {
  return (
    <View style={styles.container}>
      <View style={styles.linksContainer}>
        <TouchableOpacity onPress={onTermos}>
          <Text style={styles.link}>Termos de Uso</Text>
        </TouchableOpacity>
        <Text style={styles.separator}>•</Text>
        <TouchableOpacity onPress={onPrivacidade}>
          <Text style={styles.link}>Privacidade</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.version}>v{versao}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#2E2E2E',
    alignItems: 'center',
  },
  linksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  link: {
    color: '#C9A84C',
    fontSize: 12,
    fontWeight: '600',
    marginHorizontal: 8,
  },
  separator: {
    color: '#606060',
    fontSize: 14,
  },
  version: {
    color: '#606060',
    fontSize: 10,
  },
});
