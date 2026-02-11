import { LogoMiCartero } from "@/assets/svg/logo-mi-cartero";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from "react-native";
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import {SafeAreaView} from "react-native-safe-area-context";

interface LoginProps {
    userTextField: string;
    setUserTextField: (text: string) => void;
    errorEmailTextField: boolean;
    successEmailTextField: boolean;
    verifyUser: () => void;
    loading: boolean;
    recoveryScreen?: () => void;
}

const Login = ({
    userTextField,
    setUserTextField,
    errorEmailTextField,
    successEmailTextField,
    verifyUser,
    loading,
    recoveryScreen,
}: LoginProps) => {
    const opacity = useSharedValue(0);
    const opacityInput = useSharedValue(0);

    useEffect(() => {
        opacity.value = withTiming(1, { duration: 1000 });
        opacityInput.value = withTiming(1, { duration: 1200 });
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const animatedStyleInputs = useAnimatedStyle(() => ({
        opacity: opacityInput.value,
    }))

    return (
        <LoadingContainer loading={loading}>
            <SafeAreaView style={styles.mainContainer}>
                <Animated.View style={[styles.container, animatedStyle]}>
                    <LogoMiCartero style={{ marginTop: 60, marginBottom: 120 }} />
                    <Text style={styles.heading}>Bienvenido</Text>
                    <Text style={styles.subHeading}>Para que podamos atenderte mejor, ingresa tu correo
                        electrónico.</Text>
                    <Animated.View style={[styles.formContainer, animatedStyleInputs]}>
                        <TextInput
                            success={successEmailTextField}
                            error={errorEmailTextField}
                            value={userTextField}
                            onChangeText={setUserTextField}
                            label={"Correo electrónico"}
                            placeholder={"correos@correos.cl"}
                            leadingIcon={"mail"}
                            trailing={successEmailTextField && <MaterialIcons name="check" size={20} color="#37994C" />}
                        />
                        <Button disabled={!successEmailTextField} text={"Continuar"} onPress={verifyUser} />
                 {/*       <View style={styles.recoveryBox}>
                            <MaterialIcons name="password" size={18} color="#0033A0" style={{ width: 18, height: 18, marginRight: 6 }} />
                            <Text style={styles.recoveryText} onPress={recoveryScreen}>Recuperar contraseña</Text>
                        </View>*/}
                    </Animated.View>
                </Animated.View>
            </SafeAreaView>
        </LoadingContainer>
    )
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    mainContainer: {
        flex: 1,
        backgroundColor: "#F8F8F8"
    },
    heading: {
        fontFamily: 'Roboto_600SemiBold',
        fontSize: 26,
        lineHeight: 35,
        marginBottom: 16
    },
    subHeading: {
        marginHorizontal: 40,
        fontFamily: 'Roboto_400Regular',
        color: "#676767",
        textAlign: 'center',
        fontSize: 14,
        letterSpacing: 0.035,
        lineHeight: 21,
        marginBottom: 16
    },
    formContainer: {
        width: 304,
        gap: 24,
        borderRadius: 8,
        backgroundColor: "#FBFBFB",
        paddingVertical: 16,
        paddingHorizontal: 12,
    },
    recoveryBox: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 4,
        marginBottom: 12,
    },
    recoveryText: {
        fontFamily: 'Roboto_400Regular',
        color: "#0033A0",
        textAlign: 'center',
        fontSize: 14,
        fontWeight: "500",
        letterSpacing: 0.5,
        lineHeight: 14,
    }
})

export default Login;