import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import React from 'react';
import Flow6Screen from './index';

const Flow6Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const { noRedirect } = useLocalSearchParams<{ noRedirect?: string }>();

    const monto = '3.960';

    const enableWebRedirect = noRedirect !== '1';

    const handleVerificarPago = () => {
        console.log('Flow 6 - Verificar pago presionado - send_shipping');
        
        router.replace('/send_shipping/flow_7_payment');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <Flow6Screen
            onVerificarPago={handleVerificarPago}
            onBack={handleBack}
            enableWebRedirect={enableWebRedirect}
            monto={monto}
        />
    );
};

export default Flow6Layout;