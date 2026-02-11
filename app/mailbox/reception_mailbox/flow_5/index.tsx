import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import Mailbox_reception_tracking_card, { MailboxReceptionTrackingCardData } from '@/components/ui/molecules/Mailbox_reception_tracking_card';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Flow5ScreenProps {
    onSaveToTracking: () => void;
    onGoToHome: () => void;
    data: MailboxReceptionTrackingCardData[];
    enviosText: string;
}

const Flow5Screen = ({ onSaveToTracking, onGoToHome, data, enviosText }: Flow5ScreenProps) => {
    const insets = useSafeAreaInsets();

    const handleCopyTracking = (trackingNumber: string) => {
        console.log('Copiando número de tracking:', trackingNumber);
        // Aquí se puede implementar la lógica para copiar al clipboard
    };

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            {/* AppBar sin botón de retorno */}
            <AppBar
                title="Entrega en buzón"
                onBack={undefined}
            />

            {/* ScrollView con contenido */}
            <ScrollView
                style={styles.scrollContainer}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Contenido del flow */}
                <View style={styles.contentPlaceholder}>
                    <InfoSnackbarAlert
                        icon="check"
                        text={enviosText}
                        backgroundColor={ColorManager.custom295Merken}
                        textColor={ColorManager.green220Merken}
                        iconColor={ColorManager.green220Merken}
                    />

                    {/* Cards de tracking */}
                    <View style={styles.cardsContainer}>
                        {data.map((item, index) => (
                            <Mailbox_reception_tracking_card
                                key={index}
                                data={item}
                                onCopyTracking={handleCopyTracking}
                            />
                        ))}
                    </View>

                    <InfoSnackbarAlert
                        icon="info-outline"
                        text="Puedes hacer seguimiento de tus envíos ingresando la orden en el inicio."
                        backgroundColor={ColorManager.tertiaryContainer}
                        textColor={ColorManager.tertiary20Merken}
                        iconColor={ColorManager.tertiary20Merken}
                    />
                </View>
            </ScrollView>

            {/* Botones en columna en la parte inferior */}
            <View style={[styles.bottomContainer, { paddingBottom: 24 }]}>
                <View style={styles.buttonsColumn}>
                    {/* Botón Guardar a seguimiento */}
                    <View style={styles.buttonWrapper}>
                        <Button
                            text="Guardar en seguimientos"
                            onPress={onSaveToTracking}
                            disabled={false}
                            outlined={true}
                            textColor={ColorManager.primary}
                            borderColor={ColorManager.primary}
                        />
                    </View>

                    {/* Botón Ir a inicio */}
                    <View style={styles.buttonWrapper}>
                        <Button
                            text="Ir a inicio"
                            onPress={onGoToHome}
                            disabled={false}
                        />
                    </View>
                </View>
            </View>
        </View>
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
    contentPlaceholder: {
        flex: 1,
        minHeight: 200,
    },
    cardsContainer: {
        marginVertical: 16,
    },
    bottomContainer: {
        paddingHorizontal: 16,
        backgroundColor: ColorManager.onPrimary,
        borderTopWidth: 1,
        borderTopColor: ColorManager.secondary80,
        paddingTop: 16,
    },
    buttonsColumn: {
        flexDirection: 'column',
        gap: 12,
    },
    buttonWrapper: {
        width: '100%',
    },
});

export default Flow5Screen;