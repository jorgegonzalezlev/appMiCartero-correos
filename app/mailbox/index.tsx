import BgLogo from '@/assets/svg/bg-logo';
import { IconBuzon } from '@/assets/svg/IconBuzon';
import { IconBuzonReception } from '@/assets/svg/IconBuzonReception';
import { Button } from '@/components/ui/atoms/MerkenButton';
import { SendBox } from '@/assets/svg/send-box';
import { ScanIcon } from '@/assets/svg/scan-icon';
import HomeButton from '@/components/ui/molecules/homeButton';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppBar from '@/components/ui/molecules/appbar';
import { SendShippingLogo } from '@/assets/svg/send_shipping_logo';

interface MailboxScreenProps {
    onContinue: () => void;
    onKnowCorreos: () => void;
    onBack: () => void;
    onAdmiteEnvios: () => void;
    onEnviaBuzon: () => void;
    onSendShipping: () => void;
}

const MailboxScreen = ({ onContinue, onKnowCorreos, onBack, onAdmiteEnvios, onEnviaBuzon, onSendShipping }: MailboxScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>

            <AppBar title="Haz un envío" onBack={onBack} />
            
            {/* Logo de fondo */}
            <View style={styles.bgLogoStyle}><BgLogo /></View>
            
            <View style={styles.content}>
                {/* Título principal */}
                <Text style={styles.mainTitle}>¿Qué quieres hacer?</Text>

                {/* Margen de 10px */}
                <View style={styles.marginTop}>
                    <HomeButton
                        style={{ marginBottom: 16, zIndex: 20 }}
                        icon={<ScanIcon />}
                        title={'Usar buzón'}
                        subtitle={'Paquetes pagados o envíos con bolsa prefranqueada.'}
                        onPress={onEnviaBuzon}
                    />

                    <HomeButton
                        style={{ zIndex: 20 }}
                        icon={<SendBox />}
                        title={'Haz un envío'}
                        subtitle={'Completa la información en pocos pasos.'}
                        onPress={onSendShipping}
                    />
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.secondary95,
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        color: ColorManager.onSurface,
        fontFamily: 'Roboto_700Bold',
        marginBottom: 10,
    },
    marginTop: {
        marginTop: 10,
        width: '100%',
    },
    horizontalContainer: {
        flexDirection: 'column',
        justifyContent: 'space-between',
        gap: 16,
    },
    leftContainer: {
        flex: 1,
        borderRadius: 8,
        padding: 16,
        minHeight: 100,
    },
    rightContainer: {
        flex: 1,
        borderRadius: 8,
        padding: 16,
        minHeight: 100,
    },
    bottomContainer: {
        paddingHorizontal: 16,
        paddingTop: 48,
        paddingBottom: 16,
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
    }
});

export default MailboxScreen;