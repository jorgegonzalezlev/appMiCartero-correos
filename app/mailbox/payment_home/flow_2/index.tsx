import BgLogo from '@/assets/svg/bg-logo';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { BolsaRojaBuzon } from '@/assets/svg/bolsa-roja-buzon';
import HistoryStep from '@/components/ui/molecules/history_step';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Flow2Props {
    onEntendido: () => void;
    trackingNumber: string;
}

const Flow2: React.FC<Flow2Props> = ({ onEntendido, trackingNumber }) => {
    return (
        <View style={styles.container}>
            <AppBar title="Proceso finalizado" />

            {/* Logo de fondo */}
            <View style={styles.bgLogoStyle}><BgLogo /></View>

            <View style={styles.content}>
                <View style={styles.centerContent}>
                    <BolsaRojaBuzon />
                    <Text style={styles.title}>Estas a un paso</Text>
                    <Text style={styles.subtitle}>Ahora puedes dejar la bolsa en el buzón escaneado.</Text>

                    <View style={styles.trackingContainer}>
                        <Text style={styles.trackingLabel}>N° seguimiento</Text>
                        <Text style={styles.trackingValue}>{trackingNumber}</Text>
                    </View>

                    <View style={styles.historyContainer}>
                        <HistoryStep
                            label="Pago realizado"
                            completed
                            showConnectorBelow
                        />
                        <HistoryStep
                            label="Admisión realizada"
                            completed
                        />
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <Button
                    text="Entendido"
                    onPress={onEntendido}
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
        marginTop: 8,
        fontSize: 16,
        fontWeight: '500',
        color: ColorManager.secondary20,
        textAlign: 'center',
        lineHeight: 21,
        letterSpacing: 0.1,
    },
    trackingContainer: {
        marginTop: 24,
        borderRadius: 8,
        paddingVertical: 12,
        paddingHorizontal: 16,
        backgroundColor: ColorManager.onPrimary,
        alignItems: 'center',
        width: '100%',
    },
    trackingLabel: {
        fontSize: 16,
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
        textAlign: 'center',
        fontWeight: '500',
    },
    trackingValue: {
        marginTop: 4,
        fontSize: 18,
        lineHeight: 24,
        letterSpacing: 0.1,
        color: ColorManager.primary,
        textAlign: 'center',
        fontWeight: '600',
    },
    footer: {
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
    historyContainer: {
        width: '50%',
        marginTop: 32,
        marginBottom: 32,
    },
});

export default Flow2;
