import React, { useState } from 'react';
import AddContactsStep3Screen from './index';
import useAddContactWizard from '@/stores/contacts/addContactWizard';
import useContactsStore, { AddContactPayload } from '@/stores/contacts/contacts';
import { useNavigation, useRouter } from 'expo-router';
import { StackActions } from '@react-navigation/native';

export default function AddContactsStep3Layout() {
    const wizard = useAddContactWizard();
    const router = useRouter();
    const navigation = useNavigation();
    const { addContact } = useContactsStore();
    // Estado para la lista seleccionada
    const [selectedList, setSelectedList] = useState<number>(0);
    const [showCreateListModal, setShowCreateListModal] = useState(false);
    const [newListName, setNewListName] = useState('');
    const [newListNameError, setNewListNameError] = useState(false);
    const [newListNameSuccess, setNewListNameSuccess] = useState(false);

    // Validación del nombre de la nueva lista
    React.useEffect(() => {
        if (newListName.length >= 3) {
            setNewListNameSuccess(true);
            setNewListNameError(false);
        } else if (newListName.length > 0 && newListName.length < 3) {
            setNewListNameError(true);
            setNewListNameSuccess(false);
        } else {
            setNewListNameError(false);
            setNewListNameSuccess(false);
        }
    }, [newListName]);

    const handleListSelect = (listId: number) => {
        setSelectedList(listId);
    };

    const handleOpenCreateListModal = () => {
        setShowCreateListModal(true);
    };

    const handleCloseCreateListModal = () => {
        setShowCreateListModal(false);
        setNewListName('');
        setNewListNameError(false);
        setNewListNameSuccess(false);
    };

    const handleCreateList = () => {
        console.log('Crear nueva lista:', newListName);
        // servicio para crear la lista
        handleCloseCreateListModal();
    };

    /**
     * Navega dos pantallas hacia atrás en el stack.
     * Por ejemplo, desde el Paso 3 al Paso 1.
     */
    const handleGoBackTwoScreens = () => {
        // Despacha una acción para quitar 2 pantallas de la pila de navegación
        navigation.dispatch(StackActions.pop(3));
    };

    return (
        <AddContactsStep3Screen
            selectedList={selectedList}
            handleListSelect={handleListSelect}
            showCreateListModal={showCreateListModal}
            handleOpenCreateListModal={handleOpenCreateListModal}
            handleCloseCreateListModal={handleCloseCreateListModal}
            newListName={newListName}
            setNewListName={setNewListName}
            newListNameError={newListNameError}
            newListNameSuccess={newListNameSuccess}
            handleCreateList={handleCreateList}
            handleSaveContact={handleSaveContact}
        />
    );

    function handleSaveContact(payloadOverride?: Partial<AddContactPayload>) {
        // Base desde el wizard
        const base: AddContactPayload = {
            address_name: wizard.alias,
            region: wizard.region || "",
            commune: wizard.commune,
            address_street: wizard.address_street,
            address_number: wizard.address_number,
            postalCode: wizard.postalCode || "",
            postalCode_commune: undefined,
            latitude: undefined,
            longitude: undefined,
            contact_name: wizard.contact_name,
            contact_lastName: wizard.contact_lastName,
            contact_email: wizard.contact_email,
            contact_nid: wizard.contact_nid || undefined,
            contact_phone: wizard.contact_phone,
            idAddress_list: undefined,
            phone: wizard.contact_phone,
        };

        // Merge con override externo si llega desde otro flujo
        const finalPayload: AddContactPayload = {
            ...base,
            ...(payloadOverride || {}),
        } as AddContactPayload;
        // Forzar id de lista seleccionado en este paso
        finalPayload.idAddress_list = selectedList || undefined;

        addContact(finalPayload)
            .then(() => {
                wizard.reset();
                handleGoBackTwoScreens();
            })
            .catch(() => {
                // Silenciar error: el store ya gestiona error/loading; se podría mostrar feedback
            });
    }
}
