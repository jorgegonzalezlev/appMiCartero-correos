import { useNavigation, useRouter } from 'expo-router';
import React from 'react';
import Flow2Screen from './index';

const Flow2Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();

    const handleScanear = () => {
        console.log('Flow 2 - Escanear presionado');
        router.push('/mailbox/send_mailbox/flow_3');
    };

    const handleKnowSizes = () => {
        console.log('Conocer tamaños y tarifas presionado');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <Flow2Screen 
            onScanear={handleScanear}
            onKnowSizes={handleKnowSizes}
            onBack={handleBack}
        />
    );
};

export default Flow2Layout;