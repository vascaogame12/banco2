

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { Lock, Eye, EyeOff } from 'lucide-react-native';
import styles, { COLORS } from '../styles';

export default function CampoSenha({ value = '', onChangeText }) {
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused]   = useState(false);
  

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>Senha</Text>

      <View style={[styles.inputWrapper, focused && styles.inputWrapperFocused]}>
        <View style={styles.inputIcon}>
          <Lock
            size={16}
            color={focused ? COLORS.gold : COLORS.textMuted}
            strokeWidth={1.8}
          />
        </View>
        <TextInput
          style={styles.input}
          placeholder="Ex: 3840720"
          placeholderTextColor={COLORS.textMuted}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={!showPass}
          autoCapitalize="none"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
        <TouchableOpacity
          style={styles.eyeButton}
          onPress={() => setShowPass(!showPass)}
        >
          {showPass
            ? <EyeOff size={18} color={COLORS.gold} strokeWidth={1.8} />
            : <Eye    size={18} color={COLORS.gold} strokeWidth={1.8} />
          }
        </TouchableOpacity>
      </View>

      {/* Visual de força removido por solicitação do usuário */}
    </View>
  );
}