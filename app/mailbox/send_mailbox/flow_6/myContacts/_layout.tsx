import useReceiverStore from '@/stores/shipping/receiver';
import { Slot, useNavigation, usePathname } from 'expo-router';
import React, { useState } from 'react';
import MyContactsScreen from './index';

export interface ContactItem {
    id: string;
    alias: string;
    fullName: string;
    phone: string;
    email: string;
    addressLine: string;
    commune: string;
    isFavorite?: boolean;
}

const Flow6MyContactsLayout = () => {
    const navigation = useNavigation();
    const pathname = usePathname();
    const { setReceiver } = useReceiverStore();

    const [contacts] = useState<ContactItem[]>([
        {
            id: '1',
            alias: 'Casa mamá',
            fullName: 'María González',
            phone: '+56 9 1234 5678',
            email: 'maria.gonzalez@example.com',
            addressLine: 'Av. Los Leones 1234, Depto 201',
            commune: 'Providencia, Región Metropolitana',
            isFavorite: true,
        },
        {
            id: '2',
            alias: 'Oficina',
            fullName: 'Bruno Tár., Oficina',
            phone: '+56 2 2456 7890',
            email: 'bruno.oficina@example.com',
            addressLine: 'Nueva Costanera 321, Piso 7',
            commune: 'Vitacura, Región Metropolitana',
        },
        {
            id: '3',
            alias: 'Tío Juan',
            fullName: 'Juan Pérez',
            phone: '+56 9 8765 4321',
            email: 'juan.perez@example.com',
            addressLine: 'Pasaje Las Rosas 45',
            commune: 'Maipú, Región Metropolitana',
        },
        {
            id: '4',
            alias: 'Cliente ACME',
            fullName: 'ACME S.A.',
            phone: '+56 2 2345 6789',
            email: 'contacto@acme.cl',
            addressLine: 'Av. Apoquindo 4501, Oficina 902',
            commune: 'Las Condes, Región Metropolitana',
        },
        {
            id: '5',
            alias: 'Hermana',
            fullName: 'Carolina González',
            phone: '+56 9 9988 7766',
            email: 'carolina.g@example.com',
            addressLine: 'Camino El Alba 7890',
            commune: 'La Reina, Región Metropolitana',
        },
    ]);

    const [selectedContactId, setSelectedContactId] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    if (pathname !== '/mailbox/send_mailbox/flow_6/myContacts') {
        return <Slot />;
    }

    const handleBack = () => {
        navigation.goBack();
    };

    const handleSelectContact = (id: string) => {
        setSelectedContactId(id);
    };

    const handleConfirm = () => {
        const selected = contacts.find(c => c.id === selectedContactId);
        if (!selected) return;

        // Actualiza el receptor con los datos del contacto seleccionado
        setReceiver(selected.fullName, '', selected.email);
        navigation.goBack();
    };

    return (
        <MyContactsScreen
            contacts={contacts}
            selectedContactId={selectedContactId}
            onSelectContact={handleSelectContact}
            onBack={handleBack}
            onConfirm={handleConfirm}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
        />
    );
};

export default Flow6MyContactsLayout;
