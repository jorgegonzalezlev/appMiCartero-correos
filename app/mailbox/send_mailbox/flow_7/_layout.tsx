import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Flow7Screen from './index';

const Flow7Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [step, setStep] = useState(3);
    const [detalle, setDetalle] = useState('');
    const [valor, setValor] = useState('');
    const [numeroBoleta, setNumeroBoleta] = useState('');
    const [isChecked, setIsChecked] = useState(false);

    const numericValor = Number(valor || '0');
    const isValorAboveLimit = numericValor > 50000;

    const isDetalleValid = detalle.trim().length > 1;
    const isValorValid = numericValor > 0;
    const shouldShowNumeroBoleta = isValorAboveLimit;
    const isNumeroBoletaValid = !shouldShowNumeroBoleta || numeroBoleta.trim().length > 3;

    const canContinue = isChecked && isDetalleValid && isValorValid && isNumeroBoletaValid;

    useEffect(() => {
        setStep(3);
    }, []);

    const handleContinue = () => {
        console.log('Flow 7 - Continuar presionado');
        router.push('/mailbox/send_mailbox/flow_8');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleCheckboxToggle = () => {
        setIsChecked(!isChecked);
    };

    return (
        <Flow7Screen
            onContinue={handleContinue}
            onBack={handleBack}
            step={step}
            detalle={detalle}
            setDetalle={setDetalle}
            valor={valor}
            setValor={setValor}
            numeroBoleta={numeroBoleta}
            setNumeroBoleta={setNumeroBoleta}
            isChecked={isChecked}
            onCheckboxToggle={handleCheckboxToggle}
            isDetalleValid={isDetalleValid}
            isValorValid={isValorValid}
            shouldShowNumeroBoleta={shouldShowNumeroBoleta}
            isNumeroBoletaValid={isNumeroBoletaValid}
            canContinue={canContinue}
        />
    );
};

export default Flow7Layout;