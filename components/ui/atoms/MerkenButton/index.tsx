import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    StyleProp,
    ViewStyle,
    View
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

export interface ButtonProps {
    text: string;
    onPress: () => void;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
    outlined?: boolean;
    borderColor?: string; // opcional: cambiar color borde
    textColor?: string; // opcional: cambiar color texto
    iconName?: keyof typeof MaterialIcons.glyphMap; // opcional: agregar icono
    iconSize?: number; // opcional: tamaño del ícono
    iconColor?: string; // opcional: color del ícono
}

export const Button: React.FC<ButtonProps> = ({
    text,
    onPress,
    disabled = false,
    style,
    outlined,
    borderColor,
    textColor,
    iconName,
    iconSize = 20,
    iconColor,
}) => {
    const buttonStyle = [
        style,
        outlined
            ? [styles.buttonOutlined, borderColor && { borderColor }]
            : styles.button,
        disabled && styles.buttonDisabled,
    ];

    const textStyle = [
        outlined ? styles.textOutlined : styles.text,
        textColor && { color: textColor },
    ];

    const effectiveIconColor = iconColor || (outlined ? '#0033A0' : 'white');

    return (
        <TouchableOpacity
            style={buttonStyle}
            onPress={disabled ? undefined : onPress}
            disabled={disabled}
        >
            <View style={styles.content}>
                {iconName && (
                    <MaterialIcons
                        name={iconName}
                        size={iconSize}
                        color={effectiveIconColor}
                        style={styles.icon}
                    />
                )}
                <Text style={textStyle}>{text}</Text>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        width: '100%',
        height: 45,
        borderRadius: 100,
        backgroundColor: '#D61500',
        justifyContent: 'center',
        alignItems: 'center',
    },
    buttonOutlined: {
        width: '100%',
        height: 45,
        borderRadius: 100,
        backgroundColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#0033A0',
    },
    buttonDisabled: {
        backgroundColor: 'rgba(214, 21, 0, 0.4)',
    },
    text: {
        color: 'white',
        fontSize: 16,
        fontFamily: 'Roboto_500Medium',
        letterSpacing: 0.5,
    },
    textOutlined: {
        color: '#0033A0',
        fontSize: 16,
        fontFamily: 'Roboto_500Medium',
        letterSpacing: 0.5,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginRight: 8,
    },
});