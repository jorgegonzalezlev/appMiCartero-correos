import { ColorManager } from '@/constants/ColorManager';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { StyleProp, StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface InfoLinkRowProps {
  text: string;
  iconName?: keyof typeof MaterialIcons.glyphMap;
  onPress?: () => void;
  /** Estilo opcional para el contenedor (márgenes, paddings, etc.) */
  style?: StyleProp<ViewStyle>;
  /** Estilo opcional para el texto (colores, tamaños, etc.) */
  textStyle?: StyleProp<TextStyle>;
  /** Color opcional para el ícono, por defecto tertiary40Merken */
  iconColor?: string;
}

const InfoLinkRow: React.FC<InfoLinkRowProps> = ({
  text,
  iconName = 'info-outline',
  onPress,
  style,
  textStyle,
  iconColor,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}
      style={[styles.container, style]}
    >
      <MaterialIcons
        name={iconName}
        size={18}
        color={iconColor ?? ColorManager.tertiary40Merken}
      />
      <Text style={[styles.text, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  text: {
    marginLeft: 8,
    color: ColorManager.tertiary40Merken,
    fontWeight: '500',
    fontSize: 14,
    lineHeight: 14,
    letterSpacing: 0.5,
  },
});

export default InfoLinkRow;
