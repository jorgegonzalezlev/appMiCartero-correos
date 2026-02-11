import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React, { use, useEffect, useState } from 'react';
import ManualNameScreen from './index';
import { validateRut } from '@/common/utils/rut';

const SendShippingFlow2ManualNameLayout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const pathname = usePathname();

    // Estado de los inputs
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [docType, setDocTypeState] = useState<'rut' | 'pasaporte'>('rut');
    const [docValue, setDocValue] = useState('');

    const [rutActive, setRutActive] = useState(true);
    const [rutValid, setRutValid] = useState(false);

    const [nameValid, setNameValid] = useState(false);
    const [surnameValid, setSurnameValid] = useState(false);

    useEffect(() => {
        if (docValue.length > 0) {
            if (docType === 'rut') {
                setRutValid(validateRut(docValue));
            } else {
                setRutValid(docValue.length >= 7);
            }
        } else {
            setRutValid(false);
        }
    }, [docValue, docType]);

    useEffect(() => {
        setNameValid(name.length > 0);
    }, [name]);

    useEffect(() => {
        setSurnameValid(surname.length > 0);
    }, [surname]);

    const handleContinue = () => {
        router.push('/send_shipping/flow_2');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    if (pathname !== '/send_shipping/flow_2/manualName') {
        return <Slot />;
    }

    const setDocType = (type: 'rut' | 'pasaporte') => {
        setDocTypeState(type);
        setDocValue(''); // Limpia el input al cambiar tipo
    };

    return (
        <ManualNameScreen
            onContinue={handleContinue}
            onBack={handleBack}
            name={name}
            setName={setName}
            surname={surname}
            setSurname={setSurname}
            docType={docType}
            setDocType={setDocType}
            docValue={docValue}
            setDocValue={setDocValue}
            rutActive={rutActive}
            setRutActive={setRutActive}
            rutValid={rutValid}
            setRutValid={setRutValid}
            nameValid={nameValid}
            surnameValid={surnameValid}
        />
    );
};

export default SendShippingFlow2ManualNameLayout;

