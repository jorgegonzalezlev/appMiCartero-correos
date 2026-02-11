import React from "react";
import {StyleSheet, View, Text} from "react-native";
import AppBar from "@/components/ui/molecules/appbar";
import { useNavigation, useRouter} from "expo-router";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import Button from "@/components/ui/atoms/button";
import {ColorManager} from "@/constants/ColorManager";
import useCambioCorreo from "@/hooks/useCambioCorreo";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import { useSnackbar } from "@/hooks/useSnackbar";

const ChangePasswordScreen = () => {
    const navigation = useNavigation()
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { showSnackbar } = useSnackbar();

    const { loading, run } = useCambioCorreo();

    const handleSendCode = async () => {
        const res = await run();
        if (!res.ok) {
            showSnackbar(res.error || "No se pudo enviar el código. Intenta nuevamente.");
            return;
        }
        const keyticket = (res.data as any)?.msg?.keyTicket;
        router.push({
            pathname: '/configuration/change_password/code_validate',
            params: keyticket ? { keyticket } : {},
        } as any);
    }

    return (
        <LoadingContainer loading={loading}>
        <View style={[styles.container, {paddingBottom: insets.bottom}]}> 
            <AppBar title="Cambiar contraseña" onBack={navigation.goBack}/>
            <View style={{paddingHorizontal: 24}}>
                <Text style={{
                    fontSize: 16,
                    fontWeight: '400',
                    color: ColorManager.secondary20,
                    marginTop: 24,
                    textAlign: "center",
                    fontFamily: 'Roboto_400Regular',
                }}>Para poder cambiar tu contraseña deberás ingresar un código de verificación que te enviaremos a tu
                    cuenta de email registrado.</Text>
            </View>
            <View style={{paddingHorizontal: 16}}>
                <Button title={loading ? "Enviando..." : "Enviar código"} onPress={handleSendCode} disabled={loading}/>
            </View>
        </View>
        </LoadingContainer>
    )
}

export default ChangePasswordScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        justifyContent: "space-between"
    },
})