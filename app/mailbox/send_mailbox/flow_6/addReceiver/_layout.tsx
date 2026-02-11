import { validateRut } from '@/common/utils/rut';
import useReceiverStore from '@/stores/shipping/receiver';
import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import EditAddressScreen from './index';

const Flow6EditAddressLayout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [rutUser, setRutUser] = useState('');
    const [email, setEmail] = useState('');
    const [saveInAddresses, setSaveInAddresses] = useState(false);
    const { setReceiver } = useReceiverStore();

    const rutIsValid = validateRut(rutUser);
    const rutHasValue = rutUser.trim().length > 0;
    const rutSuccess = rutHasValue && rutIsValid;
    const rutError = rutHasValue && !rutIsValid;

    const isFormValid =
        name.trim().length > 0 &&
        surname.trim().length > 0 &&
        email.trim().length > 0 &&
        rutIsValid;

    const handleBack = () => {
        navigation.goBack();
    };

    const handleContinue = () => {
        const fullName = `${name} ${surname}`.trim();
        const rutOrPassport = rutUser;
        const receiverEmail = email;

        setReceiver(fullName, rutOrPassport, receiverEmail);
        router.back();
    };

    return (
        <EditAddressScreen
            onBack={handleBack}
            onContinue={handleContinue}
            name={name}
            setName={setName}
            surname={surname}
            setSurname={setSurname}
            rutUser={rutUser}
            setRutUser={setRutUser}
            email={email}
            setEmail={setEmail}
            saveInAddresses={saveInAddresses}
            setSaveInAddresses={setSaveInAddresses}
            rutSuccess={rutSuccess}
            rutError={rutError}
            isFormValid={isFormValid}
        />
    );
};

export default Flow6EditAddressLayout;
