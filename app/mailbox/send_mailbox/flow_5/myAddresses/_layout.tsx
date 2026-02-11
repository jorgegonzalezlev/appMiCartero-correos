import useDestinationStore from '@/stores/shipping/destination';
import { Slot, useNavigation, usePathname } from 'expo-router';
import React, { useState } from 'react';
import MyAddressesScreen from './index';

export interface AddressItem {
    id: string;
    alias: string;
    street: string;
    commune: string;
}

const Flow5MyAddressesLayout = () => {
    const navigation = useNavigation();
    const pathname = usePathname();
    const { setDestination } = useDestinationStore();

    const [addresses] = useState<AddressItem[]>([
        {
            id: '1',
            alias: 'Casa',
            street: 'Av. Los Leones 1234, Depto 201',
            commune: 'Providencia, Región Metropolitana',
        },
        {
            id: '2',
            alias: 'Oficina',
            street: 'Nueva Costanera 321, Piso 7',
            commune: 'Vitacura, Región Metropolitana',
        },
        {
            id: '3',
            alias: 'Bodega',
            street: 'Pasaje Las Rosas 45',
            commune: 'Maipú, Región Metropolitana',
        },
    ]);

    const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    if (pathname !== '/mailbox/send_mailbox/flow_5/myAddresses') {
        return <Slot />;
    }

    const handleBack = () => {
        navigation.goBack();
    };

    const handleSelectAddress = (id: string) => {
        setSelectedAddressId(id);
    };

    const handleConfirm = () => {
        const selected = addresses.find(a => a.id === selectedAddressId);
        if (!selected) return;

        // separa comuna y número/calle de forma simple
        setDestination(selected.commune, selected.street);
        navigation.goBack();
    };

    return (
        <MyAddressesScreen
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSelectAddress={handleSelectAddress}
            onBack={handleBack}
            onConfirm={handleConfirm}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
        />
    );
};

export default Flow5MyAddressesLayout;
