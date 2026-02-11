import useReceiverStore from '@/stores/shipping/receiver';
import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Flow6Screen from './index';

const Flow6Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const pathname = usePathname();
    const [step, setStep] = useState(2);
    const [nameModalVisible, setNameModalVisible] = useState(false);
    const { receiverName, receiverRut, receiverEmail } = useReceiverStore();

    useEffect(() => {
        setStep(2);
    }, []);

    const handleContinue = () => {
        console.log('Flow 6 - Continuar presionado');
        router.push('/mailbox/send_mailbox/flow_7');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleEditName = () => {
        console.log('Editar nombre');
        setNameModalVisible(true);
    };

    const handleCloseNameModal = () => {
        setNameModalVisible(false);
    };

    const handleSelectManualName = () => {
        console.log('Flow 6 - Ingreso manual de nombre');
        setNameModalVisible(false);
        router.push('./flow_6/addReceiver');
    };

    const handleSelectFromContacts = () => {
        console.log('Flow 6 - Seleccionar nombre desde mis contactos');
        setNameModalVisible(false);
        router.push('/mailbox/send_mailbox/flow_6/myContacts');
    };

    const nameBottomText = (() => {
        const parts = [receiverName, receiverRut, receiverEmail].filter(Boolean);
        return parts.length > 0 ? parts.join('\n') : null;
    })();

    if (pathname !== '/mailbox/send_mailbox/flow_6') {
        return <Slot />;
    }

    return (
        <Flow6Screen
            onContinue={handleContinue}
            onBack={handleBack}
            step={step}
            onEditName={handleEditName}
            nameModalVisible={nameModalVisible}
            onCloseNameModal={handleCloseNameModal}
            onSelectManualName={handleSelectManualName}
            onSelectFromContacts={handleSelectFromContacts}
            nameBottomText={nameBottomText}
        />
    );
};

export default Flow6Layout;