import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import { Text, TextStyle, TouchableOpacity, View } from 'react-native';

type InfoSnackbarAlertProps = {
    backgroundColor?: string;
    text?: string;
    subText?: string; // Texto secundario opcional
    textColor?: string;
    icon?: string; // nombre del icono de MaterialIcons
    iconColor?: string;
    responsive?: boolean;
    fullWidth?: boolean;
    actionText?: string; // Texto del botón de acción
    onActionPress?: () => void; // Función que se ejecuta al presionar el botón
    styleText?: TextStyle; // Estilo personalizado para el texto principal
    styleSubText?: TextStyle; // Estilo personalizado para el subtexto
    // Props para texto mixto (parte normal + parte con estilo)
    mixedText?: string; // Texto que va antes de la parte con estilo
    styledText?: string; // Texto que va con estilo especial
    styledTextStyle?: TextStyle; // Estilo para la parte con estilo especial
};

const DEFAULT_BG = '#FFEBB2';
const DEFAULT_ICON_COLOR = '#A6890C';
const DEFAULT_TEXT_COLOR = '#795900';
const DEFAULT_TEXT = 'Info snackbar alert no text';

export const InfoSnackbarAlert: React.FC<InfoSnackbarAlertProps> = ({
    backgroundColor = DEFAULT_BG,
    text = DEFAULT_TEXT,
    subText,
    textColor = DEFAULT_TEXT_COLOR,
    icon,
    iconColor = DEFAULT_ICON_COLOR,
    responsive = false,
    fullWidth = false,
    actionText,
    onActionPress,
    styleText,
    styleSubText,
    mixedText,
    styledText,
    styledTextStyle,
}) => {
    return (
        <View
            style={{
                borderRadius: 8,
                backgroundColor: backgroundColor,
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: 12,
                paddingHorizontal: 16,
                width: fullWidth ? '100%' : (responsive ? undefined : '100%'),
                alignSelf: fullWidth ? 'stretch' : (responsive ? 'flex-start' : 'auto'),
                minWidth: responsive ? 120 : undefined,
                maxWidth: fullWidth ? undefined : (responsive ? '90%' : undefined),
            }}
        >
            {icon && (
                <MaterialIcons
                    name={icon as any}
                    size={20}
                    color={iconColor}
                    style={{ marginRight: 12, flexShrink: 0 }}
                />
            )}
            <View style={{ flex: 1, flexShrink: 1, minWidth: 0 }}>
                {mixedText && styledText ? (
                    <Text
                        style={{
                            color: textColor,
                            fontFamily: 'Roboto',
                            fontSize: 14,
                            fontStyle: 'normal',
                            fontWeight: '400',
                            lineHeight: 21,
                            letterSpacing: 0.25,
                            flexWrap: 'wrap',
                            ...styleText,
                        }}
                        numberOfLines={0}
                    >
                        {mixedText}
                        <Text style={styledTextStyle}>
                            {styledText}
                        </Text>
                    </Text>
                ) : (
                    <Text
                        style={{
                            color: textColor,
                            fontFamily: 'Roboto',
                            fontSize: 14,
                            fontStyle: 'normal',
                            fontWeight: '400',
                            lineHeight: 21,
                            letterSpacing: 0.25,
                            flexWrap: 'wrap',
                            ...styleText,
                        }}
                        numberOfLines={0}
                    >
                        {text}
                    </Text>
                )}
                {subText && (
                    <Text
                        style={{
                            color: textColor,
                            fontFamily: 'Roboto',
                            fontSize: 12,
                            fontStyle: 'normal',
                            fontWeight: '400',
                            lineHeight: 18,
                            letterSpacing: 0.25,
                            flexWrap: 'wrap',
                            marginTop: 4,
                            ...styleSubText,
                        }}
                        numberOfLines={0}
                    >
                        {subText}
                    </Text>
                )}
            </View>
            {actionText && onActionPress && (
                <TouchableOpacity 
                    onPress={onActionPress} 
                    style={{ 
                        marginLeft: 12, 
                        flexShrink: 0,
                        paddingVertical: 8,
                        paddingHorizontal: 12,
                        minHeight: 40,
                        justifyContent: 'center',
                    }}
                >
                    <Text
                        style={{
                            color: textColor,
                            fontFamily: 'Roboto',
                            fontSize: 14,
                            fontWeight: 'bold',
                            lineHeight: 21,
                            letterSpacing: 0.25,
                        }}
                    >
                        {actionText}
                    </Text>
                </TouchableOpacity>
            )}
        </View>
    );
};