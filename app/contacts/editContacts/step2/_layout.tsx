import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import EditContactsStep2Screen from './index';
import { usePredictCommunes } from '@/hooks/usePredictCommunes';
import { usePredictAddresses } from '@/hooks/usePredictAddresses';
import useContactsStore, { UpdateContactPayload } from '@/stores/contacts/contacts';
import { getPostalCode, extractPostalCode } from '@/common/services/postalCode';

export default function EditContactsStep2Layout() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const { c } = params as any;
    const { updateContact } = useContactsStore();
    
    // Estados para los campos
    const [commune, setCommune] = useState('');
    const [street, setStreet] = useState('');
    const [streetNumber, setStreetNumber] = useState('');
    const [houseApartment, setHouseApartment] = useState('');
    const [reference, setReference] = useState('');
    const [postalCode, setPostalCode] = useState('');

    // Estados de validación
    const [communeSuccess, setCommuneSuccess] = useState(true);
    const [streetSuccess, setStreetSuccess] = useState(true);
    const [streetNumberSuccess, setStreetNumberSuccess] = useState(true);
    const [houseApartmentSuccess, setHouseApartmentSuccess] = useState(true);
    const [referenceSuccess, setReferenceSuccess] = useState(true);

    // Conserva el contacto original para usar campos no editados (nombre, email, etc.)
    const [originalContact, setOriginalContact] = useState<any | null>(null);

    // Precargar datos desde parámetro `c` si existe
    useEffect(() => {
        const raw = Array.isArray(c) ? c[0] : c;
        if (!raw) return;
        try {
            const contact = JSON.parse(String(raw));
            setOriginalContact(contact);
            const communeV = contact?.comuna ?? '';
            const streetV = contact?.calle ?? '';
            const numberV = contact?.numero ?? '';
            const postalV = contact?.codigoPostal ?? '';
            const referenceV = contact?.referencia ?? '';
            const houseApartmentV = contact?.casaDepartamento ?? '';

            setCommune(communeV);
            setStreet(streetV);
            setStreetNumber(String(numberV ?? ''));
            setPostalCode(postalV);
            setReference(referenceV);

            // Flags de validación acorde a precarga
            setCommuneSuccess(!!communeV);
            setStreetSuccess(!!streetV);
            setStreetNumberSuccess(String(numberV).length > 0);
            setHouseApartment(houseApartmentV);
            setHouseApartmentSuccess(false);
            setReference(referenceV);
            setReferenceSuccess(!!referenceV);
        } catch (_) {
            // Ignorar errores de parseo
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [c]);

    // Estados para predictores/listas
    const [communeList, setCommuneList] = useState<any[]>([]);
    const [streetList, setStreetList] = useState<any[]>([]);

    // Hooks de predicción
    const { communes: predictedCommunes } = usePredictCommunes(commune, { minChars: 3, enabled: commune !== '' });
    const { addresses: predictedAddresses } = usePredictAddresses(commune, street, { minChars: 3, enabled: !!commune });

    // Validación de comuna + carga de sugerencias
    useEffect(() => {
        if (commune.length > 2) {
            setCommuneList(predictedCommunes);
            const exists = predictedCommunes.some((c: any) => (c?.nombre ?? '').toLowerCase() === commune.toLowerCase());
            setCommuneSuccess(exists);
        } else {
            setCommuneList([]);
            setCommuneSuccess(false);
        }
    }, [commune, predictedCommunes]);

    // Validación de calle + carga de sugerencias
    useEffect(() => {
        if (street.length > 2 && communeSuccess) {
            setStreetList(predictedAddresses);
            setStreetSuccess(street.length > 0);
        } else {
            setStreetList([]);
            setStreetSuccess(street.length > 0);
        }
    }, [street, communeSuccess, predictedAddresses]);

    // Validación de número de calle
    useEffect(() => {
        setStreetNumberSuccess(streetNumber.length > 0);
        // Cuando hay número, intentamos obtener el código postal
        const fetchPostal = async () => {
            if (commune && street && streetNumber) {
                try {
                    const resp = await getPostalCode(commune, street, streetNumber);
                    const code = extractPostalCode(resp);
                    setPostalCode(code || '');
                } catch (e) {
                    setPostalCode('');
                }
            } else {
                setPostalCode('');
            }
        };
        fetchPostal();
    }, [streetNumber, commune, street]);

    // Validación de casa/dpto
    useEffect(() => {
        setHouseApartmentSuccess(houseApartment.length > 0);
    }, [houseApartment]);

    // Validación de referencia
    useEffect(() => {
        setReferenceSuccess(reference.length > 0);
    }, [reference]);

    const handleCommuneSelect = (selectedCommune: string) => {
        setCommune(selectedCommune);
        setCommuneSuccess(true);
        
        // Limpiar campos dependientes
        setStreet('');
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setPostalCode('');
        setStreetSuccess(false);
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    const handleStreetSelect = (selectedStreet: string) => {
        setStreet(selectedStreet);
        setStreetSuccess(true);
        
        // Limpiar campos dependientes
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setPostalCode('');
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    const handleCommuneChange = (value: string) => {
        setCommune(value.replace(/[ÑÁ]/g, (match) => match === 'Ñ' ? 'N' : match === 'ñ' ? 'n' : match));
        
        // Limpiar todos los campos si se modifica la comuna
        setStreet('');
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setPostalCode('');
        setStreetSuccess(false);
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    const handleStreetChange = (value: string) => {
        setStreet(value.replace(/[ÑÁ]/g, (match) => match === 'Ñ' ? 'N' : match === 'ñ' ? 'n' : match));
        setStreetSuccess(value.length > 0);

        // Limpiar campos dependientes
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setPostalCode('');
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    return (
        <EditContactsStep2Screen
            commune={commune}
            setCommune={handleCommuneChange}
            street={street}
            setStreet={handleStreetChange}
            streetNumber={streetNumber}
            setStreetNumber={setStreetNumber}
            houseApartment={houseApartment}
            setHouseApartment={setHouseApartment}
            reference={reference}
            setReference={setReference}
            postalCode={postalCode}
            communeSuccess={communeSuccess}
            streetSuccess={streetSuccess}
            streetNumberSuccess={streetNumberSuccess}
            houseApartmentSuccess={houseApartmentSuccess}
            referenceSuccess={referenceSuccess}
            communeList={communeList}
            streetList={streetList}
            handleCommuneSelect={handleCommuneSelect}
            handleStreetSelect={handleStreetSelect}
            handleSaveContact={handleSaveContact}
        />
    );

    function handleSaveContact() {
        // Navegar al paso 3 (selección/creación de listas), pasando los datos de dirección editados
        const raw = Array.isArray(c) ? c[0] : c;
        const nextParams: any = {
            c: raw ? String(raw) : '',
            commune,
            street,
            streetNumber,
            houseApartment,
            reference,
            postalCode,
            // Reenviar datos editados del paso 1 si venían en la URL
            alias: Array.isArray(params.alias) ? params.alias[0] : (params.alias || ''),
            name: Array.isArray(params.name) ? params.name[0] : (params.name || ''),
            lastName: Array.isArray(params.lastName) ? params.lastName[0] : (params.lastName || ''),
            email: Array.isArray(params.email) ? params.email[0] : (params.email || ''),
            phone: Array.isArray(params.phone) ? params.phone[0] : (params.phone || ''),
            document: Array.isArray(params.document) ? params.document[0] : (params.document || ''),
            documentType: Array.isArray(params.documentType) ? params.documentType[0] : (params.documentType || ''),
        };
        router.push({ pathname: '/contacts/editContacts/step3', params: nextParams });
    }
}
