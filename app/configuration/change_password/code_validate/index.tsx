import React from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";
import AppBar from "@/components/ui/molecules/appbar"; // Keeping consistency, but header might differ based on screenshot
import Button from "@/components/ui/atoms/button";
import {ColorManager} from "@/constants/ColorManager";
export type CodeValidateProps = {
    code: string[];
    focusedIndex: number | null;
    timer: number;
    inputs: React.RefObject<(TextInput | null)[]>;
    onChangeText: (text: string, index: number) => void;
    onKeyPress: (e: any, index: number) => void;
    onFocusInput: (index: number) => void;
    onBlurInput: () => void;
    onVerify: () => void;
    onResend: () => void;
    bottomInset: number;
    onBack: () => void;
    email: string;
    title?: string;
    errorMessage?: string;
};

const CodeValidateScreen = ({
    code,
    focusedIndex,
    timer,
    inputs,
    onChangeText,
    onKeyPress,
    onFocusInput,
    onBlurInput,
    onVerify,
    onResend,
    bottomInset,
    onBack,
    email,
    title = "Cambiar contraseña",
    errorMessage,
}: CodeValidateProps) => {
    return (
        <View style={[styles.container, {paddingBottom: bottomInset}]}>            
            <AppBar title={title} onBack={onBack} />

            <View style={styles.content}>
                <Text style={styles.title}>Para continuar{"\n"}verificaremos tu correo</Text>
                
                <Text style={styles.subtitle}>
                    Hemos enviado un código de verificación al correo <Text style={styles.emailBold}>{email}</Text>
                    {"\n"}Ingrésalo a continuación:
                </Text>

                <View style={styles.otpContainer}>
                    {code.map((digit, index) => (
                        <TextInput
                            key={index}
                            ref={(el: TextInput | null) => { inputs.current[index] = el; }}
                            style={[
                                styles.otpInput,
                                focusedIndex === index && styles.otpInputFocused,
                                !!digit && styles.otpInputFilled
                            ]}
                            value={digit}
                            onChangeText={(text) => onChangeText(text, index)}
                            onKeyPress={(e) => onKeyPress(e, index)}
                            onFocus={() => onFocusInput(index)}
                            onBlur={onBlurInput}
                            keyboardType="number-pad"
                            inputMode="numeric"
                            textContentType="oneTimeCode"
                            autoComplete="one-time-code"
                            maxLength={1}
                            selectTextOnFocus
                            textAlign="center"
                        />
                    ))}
                </View>

                <View style={styles.timerContainer}>
                    <Text style={styles.timerLabel}>Reenviar link de verificación en:</Text>
                    <Text style={styles.timerValue}>{timer} seg</Text>
                    {timer === 0 && (
                        <TouchableOpacity onPress={onResend}>
                            <Text style={styles.resendLink}>Reenviar ahora</Text>
                        </TouchableOpacity>
                    )}
                </View>

                {!!errorMessage && (
                    <Text style={styles.errorText}>{errorMessage}</Text>
                )}
            </View>

            <View style={styles.footer}>
                <Button 
                    title="Verificar código" 
                    onPress={onVerify}
                />
            </View>
        </View>
    );
}

export default CodeValidateScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    logoContainer: {
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 30,
    },
    logoText: {
        color: '#D52B1E', // Example Correos red
        fontSize: 20,
        fontStyle: 'italic', // Rough approximation of logo style
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 16
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1D1D1B', // Dark text
        marginBottom: 16,
        fontFamily: 'Roboto_700Bold', // Assuming Roboto is used based on context
    },
    subtitle: {
        fontSize: 16,
        color: '#4A4A4A',
        marginBottom: 32,
        lineHeight: 22,
        fontFamily: 'Roboto_400Regular',
    },
    emailBold: {
        fontFamily: 'Roboto_700Bold',
        fontWeight: '700',
        color: '#1D1D1B',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    otpInput: {
        width: 50,
        height: 60,
        borderBottomWidth: 2,
        borderBottomColor: '#E0E0E0',
        fontSize: 24,
        fontWeight: '700',
        color: ColorManager.primary,
        padding: 0,
    },
    otpInputFocused: {
        borderBottomColor: ColorManager.primary, // Highlight color
    },
    otpInputFilled: {
        borderBottomColor: ColorManager.primary, // Filled color
    },
    timerContainer: {
        alignItems: 'center',
    },
    timerLabel: {
        fontSize: 14,
        color: '#1D1D1B',
        marginBottom: 8,
    },
    timerValue: {
        fontSize: 24,
        color: '#9E9E9E', // Grey color for timer
        fontWeight: '400',
    },
    resendLink: {
        marginTop: 10,
        color: '#D52B1E',
        fontWeight: '700',
    },
    errorText: {
        textAlign: "center",
        marginTop: 12,
        color: ColorManager.primary,
        fontSize: 16,
    },
    footer: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    }
});