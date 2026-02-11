import { MailboxSendMano } from '@/assets/svg/mailbox_send_mano';
import { MailboxSendSobre } from '@/assets/svg/mailbox_send_sobre';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Flow2ScreenProps {
    onScanear: () => void;
    onKnowSizes: () => void;
    onBack: () => void;
}

const Flow2Screen = ({ onScanear, onKnowSizes, onBack }: Flow2ScreenProps) => {
    const insets = useSafeAreaInsets();
    
    // Animaciones
    const sobreAnimation = useRef(new Animated.Value(-350)).current; // Empieza fuera de la pantalla a la izquierda
    const manoAnimation = useRef(new Animated.Value(350)).current; // Empieza fuera de la pantalla a la derecha
    const buttonsOpacity = useRef(new Animated.Value(0)).current; // Opacidad inicial 0 para los botones

    useEffect(() => {
        // Primera animación: sobre se desliza al medio
        setTimeout(() => {
            Animated.timing(sobreAnimation, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }).start();
        }, 100);

        // Segunda animación: mano sale desde la derecha después de 1 segundo
        setTimeout(() => {
            Animated.timing(manoAnimation, {
                toValue: 0,
                duration: 1000,
                useNativeDriver: true,
            }).start(() => {
                // Tercera animación: mostrar botones después de que termine la mano
                Animated.timing(buttonsOpacity, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                }).start();
            });
        }, 1100);
    }, []);

    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            {/* AppBar */}
            <AppBar title="Admite tus envíos" onBack={onBack} />
            
            <View style={styles.content}>
                {/* Texto principal */}
                <Text style={styles.mainTitle}>
                    Escoge una bolsa de Correos Chile y escanea el código en la etiqueta
                </Text>

                {/* Contenedor de animaciones */}
                <View style={styles.animationContainer}>
                    {/* Sobre animado */}
                    <Animated.View style={[
                        styles.sobreContainer, 
                        { transform: [{ translateX: sobreAnimation }] }
                    ]}>
                        <MailboxSendSobre width={280} height={186} />
                    </Animated.View>

                    {/* Mano animada */}
                    <Animated.View style={[
                        styles.manoContainer,
                        { transform: [{ translateX: manoAnimation }] }
                    ]}>
                        <MailboxSendMano width={180} height={215} />
                    </Animated.View>
                </View>
            </View>

            {/* Botón fijo en la parte inferior */}
            <Animated.View style={[
                styles.bottomContainer, 
                { paddingBottom: 24, opacity: buttonsOpacity }
            ]}>
                {/* Texto presionable "Conocer tamaños y tarifas" */}
                <TouchableOpacity onPress={onKnowSizes} style={styles.knowSizesContainer}>
                    <Text style={styles.knowSizesText}>Conocer tamaños y tarifas</Text>
                </TouchableOpacity>

                {/* Botón Escanear */}
                <Button
                    text="Escanear"
                    onPress={onScanear}
                    disabled={false}
                />
            </Animated.View>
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
        lineHeight: 32,
        textAlign: 'center',
        color: ColorManager.onSurface,
        fontFamily: 'Roboto_700Bold',
        marginBottom: 40,
    },
    animationContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    sobreContainer: {
        position: 'absolute',
        zIndex: 1,
    },
    manoContainer: {
        position: 'absolute',
        zIndex: 2,
        marginTop: 50, // Para que aparezca un poco más abajo que el sobre
        right: -50, // Posicionada hacia el margen derecho
    },
    bottomContainer: {
        paddingHorizontal: 16,
        paddingTop: 68,
        paddingBottom: 16,
    },
    knowSizesContainer: {
        marginBottom: 24,
        alignItems: 'center',
    },
    knowSizesText: {
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 0.5,
        color: ColorManager.terciary40,
        fontFamily: 'Roboto_500Medium',
    },
});

export default Flow2Screen;