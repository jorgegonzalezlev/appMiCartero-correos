import { router, Slot, useNavigation, usePathname } from 'expo-router';
import React from 'react';
import Flow2Screen from '.';

const Flow2Layout = () => {
    const navigation = useNavigation();
    const pathname = usePathname();

    if (pathname !== '/mailbox/mailbox_selected_view/flow_2') {
        return <Slot />;
    }

    const handleEnvioBolsaCorreos = () => {
        console.log('Envío con bolsa correos');
        router.push('/mailbox/send_mailbox/flow_2');
    };

    const handleAdmisionEnvios = () => {
        console.log('Admisión de envíos');
        router.push('/mailbox/reception_mailbox/flow_2');
    };

    return (
        <Flow2Screen
            onBack={navigation.goBack}
            onEnviaBuzon={handleEnvioBolsaCorreos}
            onBolsaCorreos={handleAdmisionEnvios}
        />
    );
};

export default Flow2Layout;