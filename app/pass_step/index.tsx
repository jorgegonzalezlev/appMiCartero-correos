import { LogoMiCartero } from "@/assets/svg/logo-mi-cartero";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import { MaterialIcons } from "@expo/vector-icons";
import { Chip } from "@react-native-material/core";
import React, { useEffect } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { SafeAreaView } from 'react-native-safe-area-context';


interface PassStepProps {
    email: string | string[];
    onPressChip: () => void;
    passwordTextField: string;
    setPasswordTextField: (value: string) => void;
    errorPasswordTextField: boolean;
    successPasswordTextField: boolean;
    login: () => void;
    loading: boolean;
}

const PassStep = ({
                      email,
                      onPressChip,
                      passwordTextField,
                      setPasswordTextField,
                      errorPasswordTextField,
                      successPasswordTextField,
                      login,
                      loading
                  }: PassStepProps) => {

    //animaciones

    const opacity = useSharedValue(0);
    const opacityInput = useSharedValue(0);

    useEffect(() => {
        opacity.value = withTiming(1, {duration: 1000});
        opacityInput.value = withTiming(1, {duration: 1200});
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        opacity: opacity.value,
    }));

    const animatedStyleInputs = useAnimatedStyle(() => ({
        opacity: opacityInput.value,
    }))

    // end animaciones


    return (
        <LoadingContainer loading={loading}>
        <SafeAreaView style={styles.mainContainer}>
            <Animated.View style={[styles.container, animatedStyle]}>
                <LogoMiCartero style={{marginTop: 60, marginBottom: 120}} />
                <Text style={styles.heading}>Hola de nuevo</Text>
                <Chip variant={"outlined"} label={`${email} x`} color={"#0033A0"} onPress={onPressChip}/>
                <Text style={styles.subHeading}>Ingresa tu contraseña para continuar.</Text>
                <Animated.View style={[styles.formContainer, animatedStyleInputs]}>
                    <TextInput
                        secureTextEntry={true}
                        success={successPasswordTextField}
                        error={errorPasswordTextField}
                        value={passwordTextField}
                        onChangeText={setPasswordTextField}
                        label={"Contraseña"}
                        placeholder={"*********"}
                        leadingIcon={"password"}
                        trailing={successPasswordTextField && <MaterialIcons name="check" size={20} color="#37994C"/>}
                    />
                    <Button disabled={!successPasswordTextField} text={"Ingresar"} onPress={login}/>
                    <View style={{width: "100%",alignItems: "center"}}>
                        <TouchableOpacity style={{flexDirection: "row", alignItems: "center", paddingVertical: 12}}>
                            <MaterialIcons name="password" size={20} color="#0033A0" />
                            <View style={{width: 12}} />
                            <Text style={styles.recoveryText}>
                                Recuperar contraseña
                            </Text>
                        </TouchableOpacity>
                    </View>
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
        marginBottom:16
    },
    subHeading: {
        marginTop: 16,
        marginHorizontal: 40,
        fontFamily: 'Roboto_400Regular',
        color: "#676767",
        textAlign: 'center',
        fontSize: 14,
        letterSpacing: 0.035,
        lineHeight: 21,
        marginBottom:16
    },
    formContainer: {
        width: 304,
        gap: 24,
        borderRadius: 8,
        backgroundColor: "#FBFBFB",
        paddingVertical:16,
        paddingHorizontal: 12,
    },
    recoveryText:{
        fontFamily: 'Roboto_400Regular',
        color: "#0033A0",
        textAlign: 'center',
        fontSize: 14,
        letterSpacing: 0.035,
        lineHeight: 21,
    }
})

export default PassStep;