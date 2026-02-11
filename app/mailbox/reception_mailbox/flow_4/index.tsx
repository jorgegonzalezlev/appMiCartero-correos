import { BuzonBolsa } from '@/assets/svg/buzonBolsa';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import Mailbox_List_Reception, { MailboxReceptionData } from '@/components/ui/molecules/Mailbox_List_Reception';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LoadingContainer from "@/components/ui/molecules/loadingContainer";

interface Flow4ScreenProps {
    onContinue: () => void;
    onBack: () => void;
    mailboxData: MailboxReceptionData[];
    loading?: boolean;
}

const Flow4Screen = ({ onContinue, onBack, mailboxData, loading }: Flow4ScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <LoadingContainer loading={loading ?? false}>
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            {/* AppBar */}
            <AppBar title="Entrega en buzón" onBack={onBack} />
            
            {/* ScrollView con lista de paquetes */}
            <ScrollView 
                style={styles.scrollContainer}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Icono del buzón */}
                <View style={styles.iconContainer}>
                    <BuzonBolsa width={96} height={96} />
                </View>
                
                {/* Texto de instrucción */}
                <Text style={styles.instructionText}>
                    Deposita tus paquetes en el buzón.
                </Text>

                {/* Lista de paquetes */}
                {mailboxData.map((item, index) => (
                    <Mailbox_List_Reception 
                        key={index}
                        data={item}
                    />
                ))}
            </ScrollView>

            {/* Botón fijo en la parte inferior */}
            <View style={[styles.bottomContainer, { paddingBottom: 24 }]}>
                {/* Botón Continuar */}
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={loading}
                />
            </View>
        </View>
        </LoadingContainer>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.onPrimary,
    },
    scrollContainer: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 16,
    },
    iconContainer: {
        alignItems: 'center',
        marginBottom: 24,
    },
    instructionText: {
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
        fontFamily: 'Roboto_500Medium',
        marginBottom: 16,
        textAlign: 'center',
    },
    bottomContainer: {
        paddingHorizontal: 16,
        backgroundColor: ColorManager.onPrimary,
        borderTopWidth: 1,
        borderTopColor: ColorManager.secondary80,
        paddingTop: 16,
    },
});

export default Flow4Screen;