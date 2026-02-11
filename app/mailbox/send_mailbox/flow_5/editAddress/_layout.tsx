import useDestinationStore from '@/stores/shipping/destination';
import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import EditAddressScreen from './index';

const Flow5EditAddressLayout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const setDestination = useDestinationStore((s) => s.setDestination);

    const [commune, setCommune] = useState('');
    const [streetNumber, setStreetNumber] = useState('');
    const [postalCodeCommune, setPostalCodeCommune] = useState('');
    const [additionalInfo, setAdditionalInfo] = useState('');
    const [saveInAddresses, setSaveInAddresses] = useState(false);

    const communeSuccess = commune.trim().length > 0;
    const streetNumberSuccess = streetNumber.trim().length > 0;
    const postalCodeCommuneSuccess = postalCodeCommune.trim().length > 0;
    const additionalInfoSuccess = additionalInfo.trim().length > 0;

    const isFormValid = communeSuccess && streetNumberSuccess && postalCodeCommuneSuccess;

    const handleBack = () => {
        navigation.goBack();
    };

    const handleContinue = () => {
        console.log('Flow 5 EditAddress - Continuar presionado');
        setDestination(commune, streetNumber);
        router.back();
    };

    return (
        <EditAddressScreen
            onBack={handleBack}
            onContinue={handleContinue}
            commune={commune}
            setCommune={setCommune}
            streetNumber={streetNumber}
            setStreetNumber={setStreetNumber}
            postalCodeCommune={postalCodeCommune}
            setPostalCodeCommune={setPostalCodeCommune}
            additionalInfo={additionalInfo}
            setAdditionalInfo={setAdditionalInfo}
            saveInAddresses={saveInAddresses}
            setSaveInAddresses={setSaveInAddresses}
            communeSuccess={communeSuccess}
            streetNumberSuccess={streetNumberSuccess}
            postalCodeCommuneSuccess={postalCodeCommuneSuccess}
            additionalInfoSuccess={additionalInfoSuccess}
            isFormValid={isFormValid}
        />
    );
};

export default Flow5EditAddressLayout;
