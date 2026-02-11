import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { IconButton } from "@react-native-material/core";
import React from 'react';
import { KeyboardAvoidingView, KeyboardTypeOptions, Platform, ScrollView, StyleProp, ViewStyle } from "react-native";
import BaseTextInput from "./base";

const DynamicIcon = ({ name, ...props }: any) => {
    // @ts-ignore
    const glyphMap = MaterialCommunityIcons.glyphMap || {};
    if (name in glyphMap) {
        return <MaterialCommunityIcons name={name} {...props} />;
    }
    return <MaterialIcons name={name} {...props} />;
};

export interface TextInputProps {
    value: string;
    onChangeText: (text: string) => void;
    label?: string;
    placeholder?: string;
    helperText?: string;
    disabled?: boolean;
    error?: boolean;
    warning?: boolean;
    success?: boolean;
    secureTextEntry?: boolean;
    leading?: React.ReactNode | ((props: {
        color: string;
        size: number;
    }) => (React.ReactNode | null));
    trailing?: React.ReactNode | ((props: {
        color: string;
        size: number;
    }) => (React.ReactNode | null));
    leadingIcon?: any;
    style?: StyleProp<ViewStyle>;
    maxLength?: number;
    onlyAlphanumeric?: boolean;
    showCharCounter?: boolean;
    onlyNumeric?: boolean; // Permite solo números
    onlyAlphanumericWithSpaces?: boolean; // Permite letras, números y espacios
    keyboardType?: KeyboardTypeOptions;
}

export const TextInput = ({
    value,
    onChangeText,
    label,
    placeholder,
    helperText,
    disabled,
    error,
    warning,
    success,
    secureTextEntry,
    leading,
    trailing,
    leadingIcon,
    style,
    maxLength,
    onlyAlphanumeric,
    showCharCounter,
    onlyNumeric,
    onlyAlphanumericWithSpaces,
    keyboardType,
}: TextInputProps) => {
    const [showPassword, setShowPassword] = React.useState(true);
    const [focus, setFocus] = React.useState(false);

    function colorBG() {
        if (disabled) {
            return 'rgba(103, 103, 103, 0.08)'
        } else if (focus) {
            return '#FFFFFF'
        } else if (error) {
            return 'rgba(191, 7, 0, 0.08)'
        } else if (warning) {
            return 'rgba(255, 152, 0, 0.08)'
        } else if (success) {
            return 'rgba(55, 153, 76, 0.08)'
        } else {
            return '#FFFFFF'
        }
    }

    function colorText() {
        if (disabled) {
            return '#676767'
        } else if (focus) {
            return '#212121'
        } else if (error) {
            return '#BA1B1B'
        } else if (warning) {
            return '#CDB415'
        } else if (success) {
            return '#37994C'
        } else {
            return '#212121'
        }
    }

    function colorComplement() {
        if (disabled) {
            return '#676767'
        } else if (focus) {
            return '#0033A0'
        } else if (error) {
            return '#BA1B1B'
        } else if (warning) {
            return '#CDB415'
        } else if (success) {
            return '#37994C'
        } else {
            return '#676767'
        }
    }

    const handleChangeText = (text: string) => {
        let processedText = text;
        if (onlyNumeric) {
            // Solo números
            processedText = text.replace(/[^0-9]/g, '');
        } else if (onlyAlphanumericWithSpaces) {
            // Letras, números y espacios (sin espacios dobles o más)
            processedText = text
                .replace(/[^a-zA-Z0-9 ]/g, '') // quitar caracteres no permitidos
                .replace(/ {2,}/g, ' ');       // colapsar múltiples espacios en uno
        } else if (onlyAlphanumeric) {
            // Solo letras y números
            processedText = text.replace(/[^a-zA-Z0-9]/g, '');
        }
        onChangeText(processedText);
    };

    const charCounterText =
        showCharCounter && typeof maxLength === 'number'
            ? `${value?.length ?? 0}/${maxLength}`
            : undefined;

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={10}
        >
            <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={{ flexGrow: 1 }}
            >
                <BaseTextInput
                    autoCapitalize={"none"}
                    autoCorrect={false}
                    value={value}
                    onChangeText={handleChangeText}
                    label={label}
                    placeholder={placeholder}
                    helperText={helperText}
                    secureTextEntry={secureTextEntry && showPassword}
                    editable={!disabled}
                    onFocus={() => setFocus(true)}
                    onBlur={() => setFocus(false)}
                    placeholderTextColor={colorComplement()}
                    //color linea y label
                    color={colorComplement()}
                    //color cursor
                    cursorColor={colorComplement()}
                    maxLength={maxLength}
                    charCounterText={charCounterText}
                    keyboardType={keyboardType}
                    {...(
                        leading
                            ? { leading }
                            : leadingIcon
                                ? {
                                    leading: (props: any) => (
                                        <DynamicIcon style={{ color: colorComplement() }} name={leadingIcon} {...props} />
                                    )
                                }
                                : {}
                    )}
                    trailing={secureTextEntry ? (props => (
                        <IconButton
                            icon={props =>
                                <DynamicIcon style={{ color: colorComplement() }}
                                    name={showPassword ? "eye-outline" : "eye-off-outline"} {...props} />
                            }
                            onPress={() => setShowPassword(!showPassword)} />
                    )) : trailing ? trailing : (props => <></>)}
                    style={[{ width: "100%" }, style]}
                    //color Texto
                    inputStyle={{ color: colorText() }}
                    //color de fondo
                    inputContainerStyle={{ backgroundColor: colorBG() }}
                />
            </ScrollView>
        </KeyboardAvoidingView>
    )
}