import useProfileStore from '@/stores/auth/profile';
import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Flow4Screen from './index';

const Flow4Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const { name, last_name, mail, phone } = useProfileStore();
    const [step, setStep] = useState(0);
    const [nombre, setNombre] = useState('');
    const [correo, setCorreo] = useState('');
    const [telefono, setTelefono] = useState('');

    const nombreSuccess = nombre.trim().length > 0;
    const correoSuccess = correo.trim().length > 0;
    const telefonoSuccess = telefono.trim().length > 0;

    const isFormValid = nombreSuccess && correoSuccess && telefonoSuccess;

    const profileNombre = [name, last_name].filter(Boolean).join(' ').trim();
    const profileCorreo = mail?.trim() || '';
    const profileTelefono = phone ? String(phone) : '';

    const nombreDisabled = !!profileNombre;
    const correoDisabled = !!profileCorreo;
    const telefonoDisabled = !!profileTelefono;

    useEffect(() => {
        setStep(0);
    }, []);

    // Autorrellenar desde el perfil si hay datos disponibles
    useEffect(() => {
        if (!nombre && profileNombre) {
            setNombre(profileNombre);
        }
        if (!correo && profileCorreo) {
            setCorreo(profileCorreo);
        }
        if (!telefono && profileTelefono) {
            setTelefono(profileTelefono);
        }
    }, [profileNombre, profileCorreo, profileTelefono]);

    const handleContinue = () => {
        console.log('Flow 4 - Continuar presionado');
        console.log('Datos:', { nombre, correo, telefono });
        router.push('/mailbox/send_mailbox/flow_5');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <Flow4Screen 
            onContinue={handleContinue}
            onBack={handleBack}
            step={step}
            nombre={nombre}
            setNombre={setNombre}
            correo={correo}
            setCorreo={setCorreo}
            telefono={telefono}
            setTelefono={setTelefono}
            nombreSuccess={nombreSuccess}
            correoSuccess={correoSuccess}
            telefonoSuccess={telefonoSuccess}
            isFormValid={isFormValid}
            nombreDisabled={nombreDisabled}
            correoDisabled={correoDisabled}
            telefonoDisabled={telefonoDisabled}
        />
    );
};

export default Flow4Layout;