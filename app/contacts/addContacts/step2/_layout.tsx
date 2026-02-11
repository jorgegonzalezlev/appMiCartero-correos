import React, { useEffect, useState } from 'react';
import AddContactsStep2Screen from './index';
import { useRouter } from 'expo-router';
import useAddContactWizard from '@/stores/contacts/addContactWizard';
import { getPostalCode, extractPostalCode } from '@/common/services/postalCode';
import { usePredictCommunes } from '@/hooks/usePredictCommunes';
import { usePredictAddresses } from '@/hooks/usePredictAddresses';

export default function AddContactsStep2Layout() {
    const router = useRouter();
    const wizard = useAddContactWizard();
    
    // Estados para los campos
    const [commune, setCommune] = useState(wizard.commune);
    const [street, setStreet] = useState(wizard.address_street);
    const [streetNumber, setStreetNumber] = useState(wizard.address_number);
    const [houseApartment, setHouseApartment] = useState(wizard.house_apartment || '');
    const [reference, setReference] = useState(wizard.reference || '');

    // Estados de validacion
    const [communeSuccess, setCommuneSuccess] = useState(false);
    const [streetSuccess, setStreetSuccess] = useState(false);
    const [streetNumberSuccess, setStreetNumberSuccess] = useState(false);
    const [houseApartmentSuccess, setHouseApartmentSuccess] = useState(false);
    const [referenceSuccess, setReferenceSuccess] = useState(false);

    // Estados para predictores/listas (render)
    const [communeList, setCommuneList] = useState<any[]>([]);
    const [streetList, setStreetList] = useState<any[]>([]);
    const [showCommuneList, setShowCommuneList] = useState(false);
    const [showStreetList, setShowStreetList] = useState(false);

    // Hooks de predicción (comuna/calle)
    const { communes: predictedCommunes } = usePredictCommunes(commune, { minChars: 3 });
    const { addresses: predictedAddresses } = usePredictAddresses(commune, street, { minChars: 3, enabled: !!commune });

    // Cargar y validar comunas con hook
    useEffect(() => {
        if (commune.length > 2) {
            setCommuneList(predictedCommunes);
            // éxito si hay coincidencia exacta en predicciones
            const exists = predictedCommunes.some((c: any) => (c?.nombre ?? '').toLowerCase() === commune.toLowerCase());
            setCommuneSuccess(exists);
            // mostrar lista sólo si no hay match exacto y hay sugerencias
            setShowCommuneList(predictedCommunes.length > 0 && !exists);
        } else {
            setCommuneList([]);
            setCommuneSuccess(false);
            setShowCommuneList(false);
        }
    }, [commune, predictedCommunes]);

    // Cargar y validar calles con hook
    useEffect(() => {
        if (street.length > 2 && communeSuccess) {
            setStreetList(predictedAddresses);
            // El éxito ahora es simplemente si hay texto, no requiere selección exacta
            setStreetSuccess(street.length > 0);
            setShowStreetList(predictedAddresses.length > 0 && !predictedAddresses.some((a: any) => (a?.direccion ?? '').toLowerCase() === street.toLowerCase()));
        } else {
            setStreetList([]);
            setStreetSuccess(street.length > 0);
            setShowStreetList(false);
        }
    }, [street, communeSuccess, predictedAddresses]);

    // Validación de número de calle
    useEffect(() => {
        setStreetNumberSuccess(streetNumber.length > 0);
        // Cuando hay número, intentamos obtener el código postal y lo guardamos en el wizard
        const fetchPostal = async () => {
            if (commune && street && streetNumber) {
                try {
                    const resp = await getPostalCode(commune, street, streetNumber);
                    const code = extractPostalCode(resp);
                    wizard.setField('postalCode', code || '');
                } catch (e) {
                    wizard.setField('postalCode', '');
                }
            } else {
                wizard.setField('postalCode', '');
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
        setShowCommuneList(false);
        wizard.setField('commune', selectedCommune);
        
        // Limpiar campos dependientes
        setStreet('');
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setStreetSuccess(false);
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    const handleStreetSelect = (selectedStreet: string) => {
        setStreet(selectedStreet);
        setStreetSuccess(true);
        setShowStreetList(false);
        wizard.setField('address_street', selectedStreet);
        
        // Limpiar campos dependientes
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    const handleCommuneChange = (value: string) => {
        setCommune(value.replace(/[ÑÁ]/g, (match) => match === 'Ñ' ? 'N' : match === 'ñ' ? 'n' : match));
        setCommuneSuccess(false);
        setShowCommuneList(true);
        wizard.setField('commune', value);
        
        // Limpiar todos los campos si se modifica la comuna
        setStreet('');
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setStreetSuccess(false);
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    const handleStreetChange = (value: string) => {
        setStreet(value.replace(/[ÑÁ]/g, (match) => match === 'Ñ' ? 'N' : match === 'ñ' ? 'n' : match));
        setStreetSuccess(value.length > 0);
        setShowStreetList(true);
        wizard.setField('address_street', value);
        
        // Limpiar campos dependientes
        setStreetNumber('');
        setHouseApartment('');
        setReference('');
        setStreetNumberSuccess(false);
        setHouseApartmentSuccess(false);
        setReferenceSuccess(false);
    };

    // Sincronizar cambios adicionales con wizard
    useEffect(() => {
        wizard.setField('address_number', streetNumber);
    }, [streetNumber]);
    useEffect(() => {
        wizard.setField('house_apartment', houseApartment);
    }, [houseApartment]);
    useEffect(() => {
        wizard.setField('reference', reference);
    }, [reference]);

    return (
        <AddContactsStep2Screen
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
            postalCode={wizard.postalCode}
            communeSuccess={communeSuccess}
            streetSuccess={streetSuccess}
            streetNumberSuccess={streetNumberSuccess}
            houseApartmentSuccess={houseApartmentSuccess}
            referenceSuccess={referenceSuccess}
            communeList={communeList}
            streetList={streetList}
            showCommuneList={showCommuneList}
            showStreetList={showStreetList}
            setShowCommuneList={setShowCommuneList}
            setShowStreetList={setShowStreetList}
            handleCommuneSelect={handleCommuneSelect}
            handleStreetSelect={handleStreetSelect}
            handleContinue={handleContinue}
        />
    );

    function handleContinue() {
        // Persistimos antes de continuar
        wizard.setField('commune', commune);
        wizard.setField('address_street', street);
        wizard.setField('address_number', streetNumber);
        wizard.setField('house_apartment', houseApartment);
        wizard.setField('reference', reference);
        router.push('/contacts/addContacts/step3');
    }
}
