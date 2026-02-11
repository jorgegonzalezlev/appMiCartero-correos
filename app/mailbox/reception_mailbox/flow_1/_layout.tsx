import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Alert } from 'react-native';
import Flow1Screen from './index';
import usePreadmissionStore from "../../../../stores/admission/preadmission";
import useProfileStore from '@/stores/auth/profile';

const Flow1Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [isManualCodeExpanded, setIsManualCodeExpanded] = useState(false);
    const [codeValue, setCodeValue] = useState('');
    const expandAnimation = useRef(new Animated.Value(0)).current;
    const opacityAnimation = useRef(new Animated.Value(0)).current;

    const { getPreadmissions, preadmissions, loading, clear } = usePreadmissionStore();
    const { doc: rut } = useProfileStore();

    // Limpiar el store al entrar al flujo por primera vez para asegurar un estado fresco
    useEffect(() => {
        clear();
    }, []);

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

    const validateAdmission = async (iata: string) => {
        if (!iata) {
            Alert.alert("Error", "Por favor ingrese un código");
            return;
        }

        try {
            console.log('rut: ', rut, 'iata: ', iata)
            await getPreadmissions(rut, iata);
            // El store se actualiza con los datos. Verificamos si hay envíos.
            // Usamos usePreadmissionStore.getState() para obtener el valor actualizado inmediatamente si es necesario, 
            // o confiamos en que el await terminó y el store tiene los datos.
            const currentPreadmissions = usePreadmissionStore.getState().preadmissions;
            
            if (currentPreadmissions && currentPreadmissions.length > 0) {
                router.push('/mailbox/reception_mailbox/flow_2');
            } else {
                Alert.alert("Aviso", "No se encontraron envíos asociados a su cuenta");
            }
        } catch (error) {
            Alert.alert("Error", "Ocurrió un error al buscar envíos asociados");
        }
    };

    const handleContinue = async () => {
        console.log('Flow 1 - Continuar presionado');
        await validateAdmission(codeValue);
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

    const handleScanCode = async (data: string) => {
        const iata = data.toUpperCase();
        setCodeValue(iata);
        console.log('Código escaneado:', iata);
        await validateAdmission(iata);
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
            loading={loading}
            paquete={false}
        />
    );
};

export default Flow1Layout;