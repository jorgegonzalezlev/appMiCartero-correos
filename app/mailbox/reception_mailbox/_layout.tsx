import { useTabNavigation } from '@/contexts/TabNavigationContext';
import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React from 'react';
import ReceptionMailboxScreen from './index';

const ReceptionMailboxLayout = () => {
    /* IMPORTANTE: 
        Para navegar en sub-rutas
        - Esto hace que "Slot", obtenga los hijos de la ruta /mailbox/reception_mailbox
        - Si estamos en /mailbox/reception_mailbox, mostramos la pantalla principal
        - Si estamos en /mailbox/reception_mailbox/flow_1, mostramos flow_1
        - Si estamos en /mailbox/reception_mailbox/flow_2, mostramos flow_2
        - Si estamos en /mailbox/reception_mailbox/flow_3, mostramos flow_3
    */

    const navigation = useNavigation();
    const router = useRouter();
    const pathname = usePathname();
    const { goToOfficesTab } = useTabNavigation();

    // Si no estamos en la ruta base, mostrar los sub-componentes
    if (pathname !== '/mailbox/reception_mailbox') {
        return <Slot />;
    }

    const handleContinue = () => {
        router.push('/mailbox/reception_mailbox/flow_1');
    };

    const handleKnowCorreos = () => {
        goToOfficesTab();
        router.replace('/root_container');
    };

    return (
        <ReceptionMailboxScreen 
            onContinue={handleContinue}
            onKnowCorreos={handleKnowCorreos}
            onBack={navigation.goBack}
        />
    );
};

export default ReceptionMailboxLayout;