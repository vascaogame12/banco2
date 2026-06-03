
import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import styles, { COLORS } from '../styles';

export default function BotaoPrimario({ titulo, onPress }) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{titulo}</Text>
      <ArrowRight
        size={18}
        color={COLORS.background}
        strokeWidth={2.5}
        style={styles.buttonIcon}
      />
    </TouchableOpacity>
  );
}