import AppBar from "@/components/ui/molecules/appbar";
import CardListOptions from '@/components/ui/molecules/card_list';
import { ColorManager } from '@/constants/ColorManager';
import { useNavigation } from "expo-router";
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface HelpScreenProps {
    onFrequentQuestions: () => void;
    onComplaints: () => void;
    onTerms: () => void;
    onDangerousGoods: () => void;
}

const Help = ({ 
    onFrequentQuestions, 
    onComplaints, 
    onTerms, 
    onDangerousGoods 
}: HelpScreenProps) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    return (
        <View style={{ flex: 1, backgroundColor: ColorManager.onPrimary, paddingBottom: insets.bottom }}>
            <AppBar
                title="Ayuda"
                onBack={() => navigation.goBack()}
            />
            <View style={{ paddingVertical: 24, paddingHorizontal: 16 }}>
                <CardListOptions
                    title="Reclamos y consultas"
                    noBold={true}
                    onPress={onComplaints}
                    icon="help-circle-outline"
                />
                <CardListOptions
                    title="Preguntas frecuentes"
                    noBold={true}
                    onPress={onFrequentQuestions}
                    icon="help"
                />
                <CardListOptions
                    title="Términos y condiciones"
                    noBold={true}
                    onPress={onTerms}
                    icon="document-text-outline"
                />
                <CardListOptions
                    title="Mercancías peligrosas"
                    noBold={true}
                    onPress={onDangerousGoods}
                    icon="warning-outline"
                />
            </View>
        </View>
    );
}; 

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.onPrimary,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});

export default Help;