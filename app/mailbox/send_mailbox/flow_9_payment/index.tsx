import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Linking,
    StyleSheet,
    Text,
    View
} from 'react-native';

interface Flow9Props {
    onVerificarPago: () => void;
    onBack: () => void;
    enableWebRedirect?: boolean;
    monto: string;
}

const Flow9: React.FC<Flow9Props> = ({
    onVerificarPago,
    onBack,
    enableWebRedirect = true,
    monto,
}) => {
    const [isRedirecting, setIsRedirecting] = useState(true);

    useEffect(() => {
        if (!enableWebRedirect) {
            setIsRedirecting(false);
            return;
        }

        // Simular redirección automática después de 2 segundos
        const timer = setTimeout(() => {
            setIsRedirecting(false);
            // Abrir correos.cl
            Linking.openURL('https://www.correos.cl');
        }, 2000);

        return () => clearTimeout(timer);
    }, [enableWebRedirect]);

    return (
        <View style={styles.container}>
            <AppBar title="Procesando pago" />

            <View style={styles.content}>
                <View style={styles.centerContent}>
                    {/* Animación de carga */}
                    <ActivityIndicator
                        size="large"
                        color={ColorManager.primary}
                        style={styles.loadingIndicator}
                    />

                    {/* Texto principal */}
                    <Text style={styles.mainText}>
                        Te estamos redirigiendo al pago en línea
                    </Text>

                    {/* Texto del monto */}
                    <Text style={styles.amountText}>
                        Monto a pagar: ${monto}
                    </Text>

                    {!isRedirecting && (
                        <Text style={styles.instructionText}>
                            Completa tu pago en el sitio web de Correos de Chile.{"\n"}
                            Cuando termines, presiona “Verificar pago” en la app.
                        </Text>
                    )}
                </View>
            </View>

            <View style={styles.footer}>
                <Button
                    text="Verificar pago"
                    onPress={onVerificarPago}
                    disabled={isRedirecting}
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
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    centerContent: {
        alignItems: 'center',
        width: '100%',
    },
    loadingIndicator: {
        marginBottom: 32,
    },
    mainText: {
        fontSize: 18,
        fontWeight: '600',
        color: ColorManager.primary,
        textAlign: 'center',
        marginBottom: 16,
        lineHeight: 24,
    },
    amountText: {
        fontSize: 24,
        fontWeight: '700',
        color: ColorManager.primary,
        textAlign: 'center',
        marginBottom: 24,
    },
    instructionText: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
        textAlign: 'center',
        lineHeight: 20,
        marginTop: 16,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default Flow9;