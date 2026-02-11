import useDestinationStore from '@/stores/shipping/destination';
import useReceiverStore from '@/stores/shipping/receiver';
import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated } from 'react-native';
import Flow1Screen from './index';

const Flow1Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [isManualCodeExpanded, setIsManualCodeExpanded] = useState(false);
    const [codeValue, setCodeValue] = useState('');
    const expandAnimation = useRef(new Animated.Value(0)).current;
    const opacityAnimation = useRef(new Animated.Value(0)).current;
    const { clearDestination } = useDestinationStore();
    const { clearReceiver } = useReceiverStore();

    // Limpiar domicilio y receiver al entrar a este flujo
    useEffect(() => {
        clearDestination();
        clearReceiver();
    }, [clearDestination, clearReceiver]);

    // Animaciones
    useEffect(() => {
        if (isManualCodeExpanded) {
            Animated.parallel([
                Animated.timing(expandAnimation, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: false,
                }),
                Animated.timing(opacityAnimation, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: false,
                })
            ]).start();
        } else {
            Animated.parallel([
                Animated.timing(expandAnimation, {
                    toValue: 0,
                    duration: 250,
                    useNativeDriver: false,
                }),
                Animated.timing(opacityAnimation, {
                    toValue: 0,
                    duration: 150,
                    useNativeDriver: false,
                })
            ]).start();
        }
    }, [isManualCodeExpanded]);

    const expandedHeight = expandAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 200], // Altura de expansión
    });

    const iconRotation = expandAnimation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    const handleContinue = () => {
        console.log('Flow 1 - Continuar presionado');
        router.push('/mailbox/mailbox_selected_view/flow_2');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleManualCodeToggle = () => {
        console.log('Toggle manual code input');
        setIsManualCodeExpanded(!isManualCodeExpanded);
    };

    const handleCloseManualCode = () => {
        setIsManualCodeExpanded(false);
    };

    const handleCodeChange = (text: string) => {
        // Convertir a mayúsculas y limpiar caracteres especiales
        const cleanedText = text.toUpperCase().replace(/[^A-Z0-9]/g, '');
        setCodeValue(cleanedText);
        console.log('Código ingresado:', cleanedText);
    };

    const handleScanCode = (data: string) => {
        const cleaned = data.toUpperCase().replace(/[^A-Z0-9]/g, '');
        setCodeValue(cleaned);
        console.log('Código escaneado:', cleaned);
    };

    return (
        <Flow1Screen 
            onContinue={handleContinue}
            onBack={handleBack}
            isManualCodeExpanded={isManualCodeExpanded}
            onManualCodeToggle={handleManualCodeToggle}
            onCloseManualCode={handleCloseManualCode}
            expandedHeight={expandedHeight}
            opacityAnimation={opacityAnimation}
            iconRotation={iconRotation}
            codeValue={codeValue}
            onCodeChange={handleCodeChange}
            onScanCode={handleScanCode}
        />
    );
};

export default Flow1Layout;