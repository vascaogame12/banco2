
import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import styles, { COLORS } from '../styles';

export default function CampoTexto({
  label,
  required,
  IconComponent,
  placeholder,
  value,
  onChangeText,
  keyboardType,
  hint,
  rightElement,
  secureTextEntry,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>
        {label}
        {required && <Text style={styles.required}> *</Text>}
      </Text>

      <View style={[styles.inputWrapper, focused && styles.inputWrapperFocused]}>
        {IconComponent && (
          <View style={styles.inputIcon}>
            <IconComponent
              size={16}
              color={focused ? COLORS.gold : COLORS.textMuted}
              strokeWidth={1.8}
            />
          </View>
        )}
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.textMuted}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType || 'default'}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoCapitalize="none"
          secureTextEntry={secureTextEntry}
        />
        {rightElement}
      </View>

      {hint && <Text style={styles.passwordHint}>{hint}</Text>}
    </View>
  );
}