import CardListOptions from '@/components/ui/molecules/card_list';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import {View} from 'react-native';
import AppBar from "@/components/ui/molecules/appbar";
import {useNavigation, useRouter} from "expo-router";

const ConfigurationAccount = () => {
    const navigation = useNavigation();
    const router = useRouter();
    return (
        <View style={{ flex: 1, backgroundColor: ColorManager.onPrimary }}>
            <AppBar
                title="Configuración de la cuenta"
                onBack={()=>navigation.goBack()}
            />
            <View style={{ paddingVertical: 24, paddingHorizontal: 16 }}>
                <CardListOptions
                    title="Cambio de mis datos"
                    subtitle='Nombre, apellido, telefono'
                    onPress={() => router.push('/my_profile')}
                    icon="person"
                />

                <CardListOptions
                    title="Cambia tu contraseña"
                    subtitle='Cambia tu contraseña por una nueva'
                    onPress={() => router.push('/configuration/change_password')}
                    icon="lock"
                />
            </View>
        </View>
    );
};

export default ConfigurationAccount;