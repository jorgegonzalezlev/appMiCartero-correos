import CardListOptions from '@/components/ui/molecules/card_list';
import { ColorManager } from '@/constants/ColorManager';
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {SafeAreaView} from "react-native-safe-area-context";
import AppBar from "@/components/ui/molecules/appbar";
import {useNavigation} from "expo-router";

const Security = () => {
    const [isBiometricEnabled, setIsBiometricEnabled] = useState(false);

    const handleBiometricToggle = (value: boolean) => {
        setIsBiometricEnabled(value);
        console.log('Huella biométrica activa:', value);
    };

    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.container}>
            <AppBar
                title="Seguridad"
                onBack={() => navigation.goBack()}
            />
            <View style={styles.content}>
                <CardListOptions
                    title="Activar huella"
                    noBold={true}
                    icon="fingerprint"
                    showSwitch={true}
                    switchValue={isBiometricEnabled}
                    onSwitchChange={handleBiometricToggle}
                />
            </View>
        </SafeAreaView>
    );
}; 

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.onPrimary,
    },
    content: {
        paddingVertical: 24,
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default Security;