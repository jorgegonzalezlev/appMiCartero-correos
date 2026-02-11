import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Alert } from 'react-native';
import Flow2Screen from './index';
import usePreadmissionStore from "../../../../stores/admission/preadmission";

const Flow2Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [isManualCodeExpanded, setIsManualCodeExpanded] = useState(false);
    const [codeValue, setCodeValue] = useState('');
    const expandAnimation = useRef(new Animated.Value(0)).current;
    const opacityAnimation = useRef(new Animated.Value(0)).current;

    const { preadmissions, selectedPreadmissions, addSelectedPreadmission } = usePreadmissionStore();

    useEffect(() => {
        console.log(JSON.stringify(preadmissions))
    }, [preadmissions]);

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

    const validateCode = (code: string) => {
        console.log('Validating code:', code)
        if (!code) {
            Alert.alert("Aviso", "Por favor ingresa o escanea un código");
            return;
        }
        
        const normalizedCode = code.toUpperCase().trim();
        
        // Verificar si ya fue agregado
        const alreadyAdded = selectedPreadmissions.some(p => 
            p.numSeguimiento?.toUpperCase().trim() === normalizedCode ||
            p.etiqueta?.numeroEnvio?.toUpperCase().trim() === normalizedCode ||
            p.referencia?.toUpperCase().trim() === normalizedCode ||
            p.etiqueta?.referencia?.toUpperCase().trim() === normalizedCode
        );

        if (alreadyAdded) {
            Alert.alert("Aviso", "Este envío ya ha sido agregado");
            return;
        }

        const filteredPreadmissions = preadmissions.filter(p => {
            return (
                p.numSeguimiento?.toUpperCase().trim() === normalizedCode ||
                p.etiqueta?.numeroEnvio?.toUpperCase().trim() === normalizedCode ||
                p.referencia?.toUpperCase().trim() === normalizedCode ||
                p.etiqueta?.referencia?.toUpperCase().trim() === normalizedCode
            );
        });

        console.log('Filtered preadmissions:', filteredPreadmissions)

        if (filteredPreadmissions.length > 0) {
            addSelectedPreadmission(filteredPreadmissions[0]);
            router.push('/mailbox/reception_mailbox/flow_3');
        } else {
            Alert.alert("Aviso", "El código no corresponde a un envío pendiente");
        }
    };

    const handleContinue = () => {
        console.log('Flow 2 - Continuar presionado');
        validateCode(codeValue);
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
        // Convertir a mayúsculas y permitir espacios para la referencia
        const cleanedText = text.toUpperCase();
        setCodeValue(cleanedText);
        console.log('Código ingresado:', cleanedText);
    };

    const handleScanCode = (data: string) => {
        const cleaned = data.toUpperCase().trim();
        setCodeValue(cleaned);
        console.log('Código escaneado:', cleaned);
        validateCode(cleaned);
    };

    return (
        <Flow2Screen 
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
            paquete={true}
        />
    );
};

export default Flow2Layout;