import { ColorManager } from '@/constants/ColorManager';
import {Ionicons, MaterialCommunityIcons} from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle } from 'react-native';

/**
 * Button Component
 * @param title - Texto del botón
 * @param onPress - Callback al presionar el botón
 * @param variant - Variante del botón: 'primary' | 'outlined' | 'text'
 * @param disabled - Deshabilitado (por defecto false)
 * @param fullWidth - Ancho completo (por defecto false)
 * @param icon - Nombre del icono de Ionicons (opcional)
 * @param iconPosition - Posición del icono: 'left' | 'right' (por defecto 'left')
 */

type ButtonProps = {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'outlined' | 'text';
    disabled?: boolean;
    fullWidth?: boolean;
    icon?: keyof typeof MaterialCommunityIcons.glyphMap | keyof typeof Ionicons.glyphMap;
    iconPosition?: 'left' | 'right';
};

const Button: React.FC<ButtonProps> = ({
    title,
    onPress,
    variant = 'primary',
    disabled = false,
    fullWidth = false,
    icon,
    iconPosition = 'left',
}) => {
    const getButtonStyle = (): ViewStyle => {
        const baseStyle: ViewStyle = {
            ...styles.button,
        };

        if (fullWidth) {
            baseStyle.width = '100%';
        }

        switch (variant) {
            case 'primary':
                return {
                    ...baseStyle,
                    backgroundColor: disabled ? '#CCCCCC' : ColorManager.primary || '#007AFF',
                    borderWidth: 0,
                };
            case 'outlined':
                return {
                    ...baseStyle,
                    backgroundColor: 'transparent',
                    borderWidth: 1.5,
                    borderColor: disabled ? '#CCCCCC' : ColorManager.primary || '#666666',
                };
            case 'text':
                return {
                    ...baseStyle,
                    backgroundColor: 'transparent',
                    borderWidth: 0,
                    paddingVertical: 12,
                };
            default:
                return baseStyle;
        }
    };

    const getTextStyle = (): TextStyle => {
        const baseStyle: TextStyle = {
            ...styles.buttonText,
        };

        switch (variant) {
            case 'primary':
                return {
                    ...baseStyle,
                    color: '#FFFFFF',
                };
            case 'outlined':
                return {
                    ...baseStyle,
                    color: disabled ? '#CCCCCC' : ColorManager.primary || ColorManager.secondary || '#666666',
                };
            case 'text':
                return {
                    ...baseStyle,
                    color: disabled ? '#CCCCCC' : ColorManager.primary || '#007AFF',
                };
            default:
                return baseStyle;
        }
    };

    const getIconColor = (): string => {
        switch (variant) {
            case 'primary':
                return '#FFFFFF';
            case 'outlined':
                return disabled ? '#CCCCCC' : ColorManager.primary || '#666666';
            case 'text':
                return disabled ? '#CCCCCC' : ColorManager.primary || '#007AFF';
            default:
                return '#FFFFFF';
        }
    };

    const renderIcon = () => {
        if (!icon) return null;

        // Si el nombre existe en Ionicons.glyphMap usamos Ionicons; de lo contrario MaterialCommunityIcons
        const isIonicon = typeof icon === 'string' && (Ionicons as any)?.glyphMap && icon in (Ionicons as any).glyphMap;
        const IconComponent = isIonicon ? Ionicons : MaterialCommunityIcons;

        return (
            <IconComponent
                name={icon as any}
                size={20}
                color={getIconColor()}
                style={iconPosition === 'left' ? styles.iconLeft : styles.iconRight}
            />
        );
    };

    return (
        <TouchableOpacity
            style={getButtonStyle()}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.7}
        >
            <View style={styles.content}>
                {icon && iconPosition === 'left' && renderIcon()}
                <Text style={getTextStyle()}>{title}</Text>
                {icon && iconPosition === 'right' && renderIcon()}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 48,
    },
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontSize: 16,
        fontWeight: '500',
        fontFamily: 'Roboto',
    },
    iconLeft: {
        marginRight: 8,
    },
    iconRight: {
        marginLeft: 8,
    },
});

export default Button;
