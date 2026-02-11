import { useTabNavigation } from '@/contexts/TabNavigationContext';
import { router, Slot, useNavigation, usePathname } from 'expo-router';
import React from 'react';
import MailboxScreen from './index';

const MailboxLayout = () => {
    /* IMPORTANTE: 
        Para navegar en sub-rutas
        - Esto hace que "Slot", obtenga los hijos de la ruta /mailbox
        - Si estamos en /mailbox, mostramos la pantalla principal de buzón
        - Si estamos en /mailbox/reception_mailbox, mostramos la pantalla de recepción de buzón
    */

    const navigation = useNavigation();
    const pathname = usePathname();
    const { goToOfficesTab } = useTabNavigation();

    if (pathname !== '/mailbox') {
        return <Slot />;
    }

    const handleContinue = () => {
        console.log('Presionado continuar');
    };

    const handleKnowCorreos = () => {
        console.log('Conocer Puntos Correos - Navegando al tab 1');
        goToOfficesTab();
        router.replace('/root_container');
    };

    const handleAdmiteEnvios = () => {
        console.log('Admite envíos presionado');
        router.push('/mailbox/reception_mailbox');
    };

    const handleEnviaBuzon = () => {
        console.log('Envía a través de buzón');
        router.push('/mailbox/mailbox_selected_view/flow_1');
    };

    const handleSendShipping = () => {
        console.log('Envía a través de buzón');
        router.push('./send_shipping');
    };

    return (
        <MailboxScreen 
            onContinue={handleContinue}
            onKnowCorreos={handleKnowCorreos}
            onBack={navigation.goBack}
            onAdmiteEnvios={handleAdmiteEnvios}
            onEnviaBuzon={handleEnviaBuzon}
            onSendShipping={handleSendShipping}
        />
    );
};

export default MailboxLayout;