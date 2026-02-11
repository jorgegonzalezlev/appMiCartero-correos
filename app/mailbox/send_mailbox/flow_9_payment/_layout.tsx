import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import React from 'react';
import Flow9Screen from './index';

const Flow9Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const { noRedirect } = useLocalSearchParams<{ noRedirect?: string }>();

    const monto = '3.960';

    const enableWebRedirect = noRedirect !== '1';

    const handleVerificarPago = () => {
        console.log('Flow 9 - Verificar pago presionado');
        
        // Navegar al Flow 10 (pago exitoso)
        router.push('/mailbox/send_mailbox/flow_10_payment');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <Flow9Screen
            onVerificarPago={handleVerificarPago}
            onBack={handleBack}
            enableWebRedirect={enableWebRedirect}
            monto={monto}
        />
    );
};

export default Flow9Layout;