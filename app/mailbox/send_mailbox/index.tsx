import { AramcoLogo } from '@/assets/svg/arancoLogo';
import { BuzonCorreos } from '@/assets/svg/buzonCorreos';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SendMailboxScreenProps {
    onContinue: () => void;
    onKnowCorreos: () => void;
    onBack: () => void;
}

const SendMailboxScreen = ({ onContinue, onKnowCorreos, onBack }: SendMailboxScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            {/* AppBar */}
            <AppBar title="Envía a través de buzón" onBack={onBack} />
            
            <View style={styles.content}>
                {/* Título principal */}
                <Text style={styles.mainTitle}>
                    Acércate a nuestros Puntos Correos y escanea el buzón
                </Text>

                <View style={styles.centerContent}>
                    <View style={styles.imageContainer}>
                        <AramcoLogo style={styles.logoStyle} />
                        <View style={styles.buzonContainer}>
                            <BuzonCorreos />
                        </View>
                    </View>
                </View>
            </View>

            {/* Botón fijo en la parte inferior */}
            <View style={[styles.bottomContainer, { paddingBottom: 24 }]}>
                {/* Texto presionable "Conocer Puntos Correos" */}
                <TouchableOpacity onPress={onKnowCorreos} style={styles.knowCorreosContainer}>
                    <Text style={styles.knowCorreosText}>Conocer Puntos Correos</Text>
                </TouchableOpacity>

                {/* Botón Continuar */}
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={false}
                />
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
        paddingTop: 24,
    },
    mainTitle: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        color: ColorManager.onSurface,
        fontFamily: 'Roboto_700Bold',
        marginBottom: 10,
    },
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    imageContainer: {
        position: 'relative',
        width: '100%',
        alignItems: 'center',
    },
    logoStyle: {
        width: '120%',
        height: '100%',
    },
    buzonContainer: {
        position: 'absolute',
        right: '0%',
        top: '50%',
        zIndex: 20,
    },
    bottomContainer: {
        paddingHorizontal: 16,
        paddingTop: 68,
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
    },
});

export default SendMailboxScreen;
