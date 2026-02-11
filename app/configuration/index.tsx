import CardListOptions from '@/components/ui/molecules/card_list';
import { ColorManager } from '@/constants/ColorManager';
import React, { useContext } from 'react';
import { StyleSheet, View } from 'react-native';
import { ConfigurationRouterContext } from './_layout';
import {useSafeAreaInsets} from "react-native-safe-area-context";
import AppBar from "@/components/ui/molecules/appbar";
import {router, useNavigation, useRouter} from "expo-router";
import useAuthStore from "@/stores/auth/auth";

const Configuration = () => {
    const { goToAccount, goToSecurity } = useContext(ConfigurationRouterContext);
    const navigation = useNavigation();
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const reset = useAuthStore(action => action.resetAuthTokens)

    return (
        <View style={{ flex: 1, backgroundColor: ColorManager.onPrimary, paddingBottom: insets.bottom }}>
            <AppBar
                title="Configuración"
                onBack = {() => navigation.goBack()}
            />
            <View style={{ paddingVertical: 24, paddingHorizontal: 16 }}>
                <CardListOptions
                    title="Configuración de la cuenta"
                    noBold={true}
                    onPress={() => { goToAccount(); }}
                    icon="person"
                />
           {/*     <CardListOptions
                    title="Seguridad"
                    noBold={true}
                    onPress={() => { goToSecurity(); }}
                    icon="lock"
                />*/}
                <CardListOptions
                    title="Cerrar sesión"
                    noBold={true}
                    onPress={() => {
                        reset()
                        router.replace('/login')
                    }}
                    icon="logout"
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default Configuration;