
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Globe, ChevronDown } from 'lucide-react-native';
import styles, { COLORS } from '../styles';

export default function SeletorPais({ onPress, onSelect }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState({ code: 'BR', label: 'Brasil', flag: '🇧🇷' });

  const options = [
    { code: 'US', label: 'Estados Unidos', flag: '🇺🇸' },
    { code: 'PT', label: 'Portugal', flag: '🇵🇹' },
    { code: 'ES', label: 'Espanha', flag: '🇪🇸' },
    { code: 'BR', label: 'Brasil', flag: '🇧🇷' },
  ];

  const handleToggle = () => {
    setOpen((v) => !v);
    if (!open && typeof onPress === 'function') onPress();
  };

  const handleSelect = (opt) => {
    setSelected(opt);
    setOpen(false);
    if (typeof onSelect === 'function') onSelect(opt);
  };

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>País de residência</Text>

      <TouchableOpacity
        style={styles.selectWrapper}
        activeOpacity={0.75}
        onPress={handleToggle}
      >
        <View style={styles.selectLeft}>
          <Globe size={16} color={COLORS.textMuted} strokeWidth={1.8} />
          <Text style={styles.selectFlag}>{selected.flag}</Text>
          <Text style={styles.selectText}>{selected.label}</Text>
        </View>
        <ChevronDown size={18} color={COLORS.gold} strokeWidth={2} />
      </TouchableOpacity>

      {open && (
        <View style={styles.selectOptions}>
          {options.map((opt) => (
            <TouchableOpacity
              key={opt.code}
              style={styles.selectOption}
              activeOpacity={0.7}
              onPress={() => handleSelect(opt)}
            >
              <Text style={styles.selectFlag}>{opt.flag}</Text>
              <Text style={styles.selectOptionText}>{opt.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}