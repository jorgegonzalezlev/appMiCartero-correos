import useDestinationStore from '@/stores/shipping/destination';
import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Flow5Screen from './index';

const Flow5Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const pathname = usePathname();
    const [step, setStep] = useState(1);
    const [selectedCard, setSelectedCard] = useState<'domicilio' | 'punto' | null>(null);
    const [destinationModalVisible, setDestinationModalVisible] = useState(false);

    const destinationCommune = useDestinationStore((s) => s.destinationCommune);
    const destinationStreetNumber = useDestinationStore((s) => s.destinationStreetNumber);

    useEffect(() => {
        setStep(1);
    }, []);

    const handleContinue = () => {
        console.log('Flow 5 - Continuar presionado');
        router.push('/mailbox/send_mailbox/flow_6');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleEditDestination = () => {
        console.log('Editar dirección de destino');
        setDestinationModalVisible(true);
    };

    const handleEditShipment = () => {
        console.log('Editar tipo de envío');
    };

    const handleSelectDomicilio = () => {
        setSelectedCard('domicilio');
    };

    const handleSelectPunto = () => {
        setSelectedCard('punto');
    };

    const handleCloseDestinationModal = () => {
        setDestinationModalVisible(false);
    };

    const handleSelectManualAddress = () => {
        setDestinationModalVisible(false);
        console.log("Seleccionar ingreso manual de dirección");
        router.push('/mailbox/send_mailbox/flow_5/editAddress');
    };

    const handleSelectFromAddresses = () => {
        console.log('Seleccionar desde mis direcciones');
        setDestinationModalVisible(false);
        router.push('/mailbox/send_mailbox/flow_5/myAddresses');
    };

    const domicilioBottomText = (() => {
        const parts = [destinationCommune, destinationStreetNumber].filter(part => part && part.trim().length > 0);
        return parts.length > 0 ? parts.join("\n") : null;
    })();

    const content = pathname !== '/mailbox/send_mailbox/flow_5'
        ? <Slot />
        : (
            <Flow5Screen 
                onContinue={handleContinue}
                onBack={handleBack}
                step={step}
                onEditDestination={handleEditDestination}
                onEditShipment={handleEditShipment}
                selectedCard={selectedCard}
                onSelectDomicilio={handleSelectDomicilio}
                onSelectPunto={handleSelectPunto}
                destinationModalVisible={destinationModalVisible}
                onCloseDestinationModal={handleCloseDestinationModal}
                onSelectManualAddress={handleSelectManualAddress}
                onSelectFromAddresses={handleSelectFromAddresses}
                domicilioBottomText={domicilioBottomText}
            />
        );

    return content;
};

export default Flow5Layout;