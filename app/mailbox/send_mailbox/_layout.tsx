import { useTabNavigation } from '@/contexts/TabNavigationContext';
import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React from 'react';
import SendMailboxScreen from './index';

const SendMailboxLayout = () => {
    /* IMPORTANTE: 
        Para navegar en sub-rutas
        - Esto hace que "Slot", obtenga los hijos de la ruta /mailbox/send_mailbox
        - Si estamos en /mailbox/send_mailbox, mostramos la pantalla principal
        - Si estamos en /mailbox/send_mailbox/flow_1, mostramos flow_1
        - Si estamos en /mailbox/send_mailbox/flow_2, mostramos flow_2
        - Si estamos en /mailbox/send_mailbox/flow_3, mostramos flow_3
    */

    const navigation = useNavigation();
    const router = useRouter();
    const pathname = usePathname();
    const { goToOfficesTab } = useTabNavigation();

    // Si no estamos en la ruta base, mostrar los sub-componentes
    if (pathname !== '/mailbox/send_mailbox') {
        return <Slot />;
    }

    const handleContinue = () => {
        console.log('Continuar presionado - Flow 1');
        router.push('/mailbox/send_mailbox/flow_1');
    };

    const handleKnowCorreos = () => {
        console.log('Conocer Puntos Correos - Navegando al tab 1');
        goToOfficesTab();
        router.replace('/root_container');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <SendMailboxScreen 
            onContinue={handleContinue}
            onKnowCorreos={handleKnowCorreos}
            onBack={handleBack}
        />
    );
};

export default SendMailboxLayout;
