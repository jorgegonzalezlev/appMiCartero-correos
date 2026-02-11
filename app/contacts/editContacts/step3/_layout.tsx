import React, { useEffect, useState } from 'react';
import EditContactsStep3Screen from './index';
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router';
import { StackActions } from '@react-navigation/native';
import useContactsStore, { UpdateContactPayload } from '@/stores/contacts/contacts';
import { sanitizeClPhone } from '@/common/utils/phone';

export default function EditContactsStep3Layout() {
    const router = useRouter();
    const navigation = useNavigation();
    const { createList, updateContact } = useContactsStore();
    const params = useLocalSearchParams();

    // Estado para la lista seleccionada y modal de crear lista
    const [selectedList, setSelectedList] = useState<number>(0);
    const [showCreateListModal, setShowCreateListModal] = useState(false);
    const [newListName, setNewListName] = useState('');
    const [newListNameError, setNewListNameError] = useState(false);
    const [newListNameSuccess, setNewListNameSuccess] = useState(false);

    // Datos de contacto provenientes de pasos anteriores
    const [originalContact, setOriginalContact] = useState<any | null>(null);
    // contacto (paso 1)
    const [alias, setAlias] = useState('');
    const [name, setName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [document, setDocument] = useState('');
    const [phone, setPhone] = useState('');
    // dirección (paso 2)
    const [commune, setCommune] = useState('');
    const [street, setStreet] = useState('');
    const [streetNumber, setStreetNumber] = useState('');
    const [houseApartment, setHouseApartment] = useState('');
    const [reference, setReference] = useState('');
    const [postalCode, setPostalCode] = useState('');

    // Precargar params
    useEffect(() => {
        const raw = Array.isArray(params.c) ? params.c[0] : params.c;
        if (raw) {
            try { setOriginalContact(JSON.parse(String(raw))); } catch {}
        }
        // Paso 1 (si llegan en params)
        setAlias(String(Array.isArray(params.alias) ? params.alias[0] : params.alias || ''));
        setName(String(Array.isArray(params.name) ? params.name[0] : params.name || ''));
        setLastName(String(Array.isArray(params.lastName) ? params.lastName[0] : params.lastName || ''));
        setEmail(String(Array.isArray(params.email) ? params.email[0] : params.email || ''));
        setDocument(String(Array.isArray(params.document) ? params.document[0] : params.document || ''));
        setPhone(String(Array.isArray(params.phone) ? params.phone[0] : params.phone || ''));
        // Paso 2
        setCommune(String(Array.isArray(params.commune) ? params.commune[0] : params.commune || ''));
        setStreet(String(Array.isArray(params.street) ? params.street[0] : params.street || ''));
        setStreetNumber(String(Array.isArray(params.streetNumber) ? params.streetNumber[0] : params.streetNumber || ''));
        setHouseApartment(String(Array.isArray(params.houseApartment) ? params.houseApartment[0] : params.houseApartment || ''));
        setReference(String(Array.isArray(params.reference) ? params.reference[0] : params.reference || ''));
        setPostalCode(String(Array.isArray(params.postalCode) ? params.postalCode[0] : params.postalCode || ''));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Validación del nombre de la nueva lista
    useEffect(() => {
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

    const handleCreateList = async () => {
        try {
            await createList(newListName);
            handleCloseCreateListModal();
        } catch {
            // el store ya maneja errores
        }
    };

    const handleGoBackToContacts = () => {
        // Volver al listado de contactos; sacamos 3 niveles: step3 -> step2 -> step1 -> listado
        navigation.dispatch(StackActions.pop(3));
    };

    return (
        <EditContactsStep3Screen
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

    function handleSaveContact() {
        if (!originalContact) return;
        // Usar valores editados si existen; fallback a originalContact
        const safe = (val: any, fallback: any = '') => {
            const s = String(val ?? '').trim();
            return s.length > 0 ? s : fallback;
        };
        const editedPhone = sanitizeClPhone(phone || (originalContact?.telefonoContacto ?? ''));
        const payload: UpdateContactPayload = {
            idAddress: Number(originalContact?.id ?? originalContact?._id ?? 0),
            address_name: safe(alias, originalContact?.nombreDireccion ?? ''),
            commune: commune,
            address_street: street,
            address_number: streetNumber,
            house_apartment: houseApartment || undefined,
            reference: reference || undefined,
            postalCode: postalCode || '',
            postalCode_commune: undefined,
            latitude: undefined,
            longitude: undefined,
            contact_name: safe(name, originalContact?.nombreContacto ?? ''),
            contact_lastName: safe(lastName, originalContact?.apellidoContacto ?? ''),
            contact_email: safe(email, originalContact?.emailContacto ?? ''),
            contact_nid: safe(document, originalContact?.numeroDocumentoContacto ?? ''),
            contact_phone: editedPhone,
            phone: editedPhone || undefined,
            idAddress_list: Number.isFinite(Number(selectedList)) ? Number(selectedList) : 0,
            // campo requerido por backend
            grupoDireccionesId: String(
                originalContact?.grupoDireccionesId ?? originalContact?._grupoDireccionesId ?? ''
            ),
        };

        updateContact(payload)
            .then(() => {
                handleGoBackToContacts();
            })
            .catch(() => {
                // El store maneja errores
            });
    }
}
