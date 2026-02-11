import { BellNotification } from '@/assets/svg/bell_notification';
import BgLogo from '@/assets/svg/bg-logo';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import HistoryStep from '@/components/ui/molecules/history_step';
import { InfoSnackbarAlert } from "@/components/ui/molecules/info_snackbar_alert";
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Flow1Props {
    onBack: () => void;
    onFinalizarAdmision: () => void;
    onFinishPreadmisionInfo: () => void;
}

const Flow1: React.FC<Flow1Props> = ({ onBack, onFinalizarAdmision, onFinishPreadmisionInfo }) => {
    return (
        <View style={styles.container}>
            <AppBar title="Finalizar admisión" onBack={onBack} />

            {/* Logo de fondo */}
            <View style={styles.bgLogoStyle}><BgLogo /></View>


            <ScrollView
                style={styles.content}
                contentContainerStyle={{ flexGrow: 1 }}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.centerContent}>
                    <BellNotification />
                    <Text style={styles.title}>Finaliza la admisión antes de dejar la bolsa escaneada.</Text>

                    {/* Línea de historial / pasos */}
                    <View style={styles.historyContainer}>
                        <HistoryStep
                            label="Pago realizado"
                            completed
                            showConnectorBelow
                        />
                        <HistoryStep
                            label="Admisión pendiente"
                            completed={false}
                        />
                    </View>

                    <InfoSnackbarAlert
                        text="Aún no dejes la bolsa en el buzón. Si dejas tu bolsa en el buzón sin Finalizar admisión, podrías perder tu envío."
                    />
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity onPress={onFinishPreadmisionInfo} style={styles.knowCorreosContainer}>
                    <Text style={styles.knowCorreosText}>¿Qué significa finalizar la admisión?</Text>
                </TouchableOpacity>
                <Button
                    text="Finalizar admisión"
                    onPress={onFinalizarAdmision}
                    disabled={false}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.backgroundPrimary,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 24,
        zIndex: 11,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 11,
    },
    title: {
        fontSize: 22,
        fontWeight: '500',
        color: ColorManager.primary,
        marginTop: 32,
        lineHeight: 28,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
        textAlign: 'center',
        lineHeight: 20,
    },
    historyContainer: {
        width: '50%',
        marginTop: 32,
        marginBottom: 32,
    },
    footer: {
        zIndex: 11,
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
    bgLogoStyle: {
        position: 'absolute',
        height: '120%',
        width: '98%',
        marginHorizontal: 4,
        top: '10%',
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 10,
    },
    knowCorreosContainer: {
        marginBottom: 24,
        alignItems: 'center',
    },
    knowCorreosText: {
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 0.5,
        color: ColorManager.terciary40,
        fontFamily: 'Roboto_500Medium',
    },
});

export default Flow1;
