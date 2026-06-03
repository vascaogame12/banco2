import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function Menu({ nomeUsuario, temNotificacao, onNotificacao, onPerfil }) {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.greeting}>Olá, {nomeUsuario}</Text>
        {temNotificacao && (
          <TouchableOpacity style={styles.notification} onPress={onNotificacao}>
            <Text style={styles.notificationText}>🔔</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.profileButton} onPress={onPerfil}>
          <Text style={styles.profileText}>👤</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A1A1A',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#2E2E2E',
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  notification: {
    padding: 8,
  },
  notificationText: {
    fontSize: 20,
  },
  profileButton: {
    padding: 8,
  },
  profileText: {
    fontSize: 20,
  },
});
