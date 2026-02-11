import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import Mailbox_List_Reception, { MailboxReceptionData } from '@/components/ui/molecules/Mailbox_List_Reception';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LoadingContainer from "@/components/ui/molecules/loadingContainer";

interface Flow3ScreenProps {
    onContinue: () => void;
    onBack: () => void;
    onRescan: () => void;
    mailboxData: MailboxReceptionData[];
    loading?: boolean;
}

const Flow3Screen = ({ onContinue, onBack, onRescan, mailboxData, loading }: Flow3ScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <LoadingContainer loading={loading ?? false}>
            <View style={[styles.container, {paddingBottom: insets.bottom}]}>
                {/* AppBar */}
                <AppBar title="Admisión" onBack={onBack} />
                
                {/* ScrollView con lista de paquetes */}
                <ScrollView 
                    style={styles.scrollContainer}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {mailboxData.map((item, index) => (
                        <Mailbox_List_Reception 
                            key={index}
                            data={item}
                        />
                    ))}

                    {/* Botón Volver a escanear al final de la lista */}
                    <View style={styles.rescanButtonContainer}>
                        <Button
                            text="Agregar envío"
                            onPress={onRescan}
                            outlined={true}
                            iconName={"add"}

                        />
                    </View>
                </ScrollView>

                {/* Botón fijo en la parte inferior */}
                <View style={[styles.bottomContainer, { paddingBottom: 24 }]}>
                    {/* Botón Continuar */}
                    <Button
                        text="Continuar"
                        onPress={onContinue}
                        disabled={mailboxData.length === 0}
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
    rescanButtonContainer: {
        marginTop: 16,
        marginBottom: 8,
    },
    bottomContainer: {
        paddingHorizontal: 16,
        backgroundColor: ColorManager.onPrimary,
        borderTopWidth: 1,
        borderTopColor: ColorManager.secondary80,
        paddingTop: 16,
    },
});

export default Flow3Screen;