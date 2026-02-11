import React, {useMemo, useState} from "react";
import {StyleSheet, Text, View} from "react-native";
import AppBar from "@/components/ui/molecules/appbar";
import {TextInput as MerkenTextInput} from "@/components/ui/atoms/MerkenInput";
import Button from "@/components/ui/atoms/button";
import {ColorManager} from "@/constants/ColorManager";
import {MaterialIcons} from "@expo/vector-icons";
import {useNavigation} from "expo-router";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import useChangePassword from "@/hooks/useChangePassword";
import {StackActions} from "@react-navigation/native";

const PasswordInsertScreen = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets()

    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const { loading, error, data, run } = useChangePassword();

    const rules = useMemo(() => ({
        hasUpper: /[A-Z]/.test(password),
        hasLower: /[a-z]/.test(password),
        hasNumber: /\d/.test(password),
        minLen: password.length >= 8,
    }), [password]);

    const allValid = rules.hasUpper && rules.hasLower && rules.hasNumber && rules.minLen;
    const match = confirm.length === 0 ? true : password === confirm;

    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar title="Cambio contraseña" onBack={navigation.goBack as () => void} />
            <View style={styles.content}>
                <Text style={styles.description}>
                    Tu nueva contraseña, debe contener al menos 8 caracteres, 1 letra mayúscula, 1 letra minúscula y 1 número:
                </Text>

                <View style={{gap: 16}}>
                    <MerkenTextInput
                        value={password}
                        onChangeText={setPassword}
                        success={rules.hasUpper && rules.hasLower && rules.hasNumber && rules.minLen}
                        label="Nueva contraseña *"
                        secureTextEntry
                        leadingIcon="lock"
                        maxLength={64}
                    />

                    <MerkenTextInput
                        disabled={!rules.hasUpper || !rules.hasLower || !rules.hasNumber || !rules.minLen}
                        value={confirm}
                        onChangeText={setConfirm}
                        label="Confirmar contraseña *"
                        secureTextEntry
                        leadingIcon="lock"
                        maxLength={64}
                        error={confirm.length > 0 && !match}
                        helperText={confirm.length > 0 && !match ? "Las contraseñas no coinciden" : undefined}
                    />
                </View>

                <View style={styles.rulesBox}>
                    <RuleItem ok={rules.hasUpper} text="1 Mayúscula [A-Z]" />
                    <RuleItem ok={rules.hasLower} text="1 Minúscula [a-z]" />
                    <RuleItem ok={rules.hasNumber} text="1 Valor numérico [0-9]" />
                    <RuleItem ok={rules.minLen} text="Al menos 8 caracteres" />
                </View>

                {!!error && (
                    <Text style={{ color: ColorManager.secondary40, marginTop: 8 }}>
                        Hubo problemas al cambiar la contraseña. Inténtalo nuevamente.
                    </Text>
                )}

                {!!data && (
                    <Text style={{ color: ColorManager.secondary20, marginTop: 8 }}>Operación realizada</Text>
                )}
            </View>

            <View style={styles.footer}>
                <Button
                    title="Cambiar contraseña"
                    onPress={async () => {
                        const res = await run(password);
                        if (res.ok && res.data) {
                            // Volver tres pantallas atrás
                            // Usamos goBack tres veces por compatibilidad
                            navigation.dispatch(StackActions.pop(4))
                        }
                    }}
                    disabled={loading || !(allValid && match && confirm.length > 0)}
                />
            </View>
        </View>
    );
};

const RuleItem = ({ok, text}: {ok: boolean, text: string}) => {
    return (
        <View style={styles.ruleRow}>
            <MaterialIcons
                name={ok ? "check-circle" : "cancel"}
                size={20}
                color={ok ? ColorManager.custom240 : ColorManager.secondary40}
            />
            <Text style={[styles.ruleText, {color: ok ? ColorManager.secondary20 : ColorManager.secondary40}]}>
                {text}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: 'space-between'
    },
    content: {
        paddingHorizontal: 24,
    },
    description: {
        fontSize: 16,
        lineHeight: 28,
        color: ColorManager.secondary20,
        marginTop: 16,
        marginBottom: 32,
        fontFamily: 'Roboto_400Regular'
    },
    rulesBox: {
        marginTop: 32,
        marginBottom:64,
        borderRadius: 12,
        backgroundColor: '#fff',
        paddingVertical: 12,
        paddingHorizontal: 8,
        gap: 12,
    },
    ruleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    ruleText: {
        fontSize: 16,
        fontFamily: 'Roboto_400Regular'
    },
    footer: {
        paddingHorizontal: 16,
        paddingBottom: 16,
    },
});

export default PasswordInsertScreen