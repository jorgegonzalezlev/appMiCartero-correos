import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { validateRut, formatRut } from '@/common/utils/rut';
import EditContactsStep1Screen from './index';

export default function EditContactsStep1Layout() {
    const router = useRouter();
    const { c } = useLocalSearchParams();
    
    // Estados para los campos
    const [alias, setAlias] = useState('');
    const [name, setName] = useState('');
    const [lastName, setLastName] = useState('');
    const [documentType, setDocumentType] = useState('RUT'); // 'RUT' o 'PASSPORT'
    const [document, setDocument] = useState('');
    const [documentLocked, setDocumentLocked] = useState(false); // bloquear edición cuando viene desde contacto
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');

    // Estados de validación
    const [aliasError, setAliasError] = useState(false);
    const [aliasSuccess, setAliasSuccess] = useState(true);
    const [nameError, setNameError] = useState(false);
    const [nameSuccess, setNameSuccess] = useState(true);
    const [lastNameError, setLastNameError] = useState(false);
    const [lastNameSuccess, setLastNameSuccess] = useState(true);
    const [documentError, setDocumentError] = useState(false);
    const [documentSuccess, setDocumentSuccess] = useState(true);
    const [phoneError, setPhoneError] = useState(false);
    const [phoneSuccess, setPhoneSuccess] = useState(true);
    const [emailError, setEmailError] = useState(false);
    const [emailSuccess, setEmailSuccess] = useState(true);

    // Helper local: Formato visual teléfono Chile "+56 9 XXXX XXXX"
    const formatClPhoneVisual = (input: string): string => {
        const digits = (input || '').replace(/\D/g, '');
        if (digits.length === 0) return '';
        let rest = digits;
        if (rest.startsWith('56')) rest = rest.slice(2);
        if (rest.startsWith('0')) rest = rest.slice(1);
        if (rest.startsWith('9')) rest = rest.slice(1);
        rest = rest.slice(0, 8);
        const part1 = rest.slice(0, 4);
        const part2 = rest.slice(4, 8);
        let visual = '+56 9';
        if (part1) visual += ` ${part1}`;
        if (part2) visual += ` ${part2}`;
        return visual;
    };

    // Precargar datos desde parámetro de navegación `c`
    useEffect(() => {
        const raw = Array.isArray(c) ? c[0] : c;
        if (!raw) return;
        try {
            const contact = JSON.parse(String(raw));
            setAlias(contact?.nombreDireccion ?? '');
            setName(contact?.nombreContacto ?? '');
            setLastName(contact?.apellidoContacto ?? '');
            const prePhone = contact?.telefonoContacto ?? '';
            setPhone(formatClPhoneVisual(prePhone));
            setEmail(contact?.emailContacto ?? '');
            // Prellenar documento si viene numeroDocumentoContacto del backend
            const docRaw = contact?.numeroDocumentoContacto ?? '';
            if (docRaw) {
                setDocumentType('RUT');
                setDocument(formatRut(String(docRaw)));
                setDocumentLocked(true);
            } else {
                setDocumentLocked(false);
            }
        } catch (err) {
            // silencio: si el parse falla, se mantiene el estado por defecto
        }
        // Solo al montar o cambiar `c`
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [c]);

    // Validación de alias
    useEffect(() => {
        if (alias.length >= 3) {
            setAliasSuccess(true);
            setAliasError(false);
        } else if (alias.length > 0 && alias.length < 3) {
            setAliasError(true);
            setAliasSuccess(false);
        } else {
            setAliasError(false);
            setAliasSuccess(false);
        }
    }, [alias]);

    // Validación de nombre
    useEffect(() => {
        if (name.length >= 3) {
            setNameSuccess(true);
            setNameError(false);
        } else if (name.length > 0 && name.length < 3) {
            setNameError(true);
            setNameSuccess(false);
        } else {
            setNameError(false);
            setNameSuccess(false);
        }
    }, [name]);

    // Validación de apellido
    useEffect(() => {
        if (lastName.length >= 3) {
            setLastNameSuccess(true);
            setLastNameError(false);
        } else if (lastName.length > 0 && lastName.length < 3) {
            setLastNameError(true);
            setLastNameSuccess(false);
        } else {
            setLastNameError(false);
            setLastNameSuccess(false);
        }
    }, [lastName]);

    // Validación de documento (RUT)
    useEffect(() => {
        const isValid = validateRut(document);
        setDocumentSuccess(isValid);
        setDocumentError(!isValid && document.length > 0);
    }, [document]);

    // Validación de teléfono: éxito cuando hay 8 dígitos locales (después del 9)
    useEffect(() => {
        const localDigits = phone.replace(/\D/g, '').replace(/^56/, '').replace(/^0/, '').replace(/^9/, '').slice(0, 8);
        const isValid = localDigits.length === 8;
        setPhoneSuccess(isValid);
        setPhoneError(!isValid && phone.length > 0);
    }, [phone]);

    // Validación de email
    useEffect(() => {
        if (email.length > 0) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(email)) {
                setEmailSuccess(true);
                setEmailError(false);
            } else {
                setEmailSuccess(false);
                setEmailError(true);
            }
        } else {
            setEmailSuccess(false);
            setEmailError(false);
        }
    }, [email]);

    const handleSetDocumentType = (type: string) => {
        setDocumentType(type);
        // Al cambiar el tipo, eliminamos la precarga del campo dejándolo vacío para ingresar uno nuevo
        setDocument('');
    };

    const handleSetAlias = (v: string) => {
        setAlias(v.replace(/[0-9]/g, ""));
    };

    return (
        <EditContactsStep1Screen
            alias={alias}
            setAlias={handleSetAlias}
            name={name}
            setName={setName}
            lastName={lastName}
            setLastName={setLastName}
            documentType={documentType}
            setDocumentType={handleSetDocumentType}
            document={document}
            setDocument={setDocument}
            documentLocked={documentLocked}
            phone={phone}
            setPhone={(v) => {
                const formatted = formatClPhoneVisual(v);
                setPhone(formatted);
            }}
            email={email}
            setEmail={setEmail}
            aliasError={aliasError}
            aliasSuccess={aliasSuccess}
            nameError={nameError}
            nameSuccess={nameSuccess}
            lastNameError={lastNameError}
            lastNameSuccess={lastNameSuccess}
            documentError={documentError}
            documentSuccess={documentSuccess}
            phoneError={phoneError}
            phoneSuccess={phoneSuccess}
            emailError={emailError}
            emailSuccess={emailSuccess}
            handleContinue={handleContinue}
        />
    );

    function handleContinue() {
        console.log('Edit Step 1 - Datos del contacto:', {
            alias,
            name,
            lastName,
            documentType,
            document,
            phone,
            email
        });
        const raw = Array.isArray(c) ? c[0] : c;
        const baseParams: any = {
            // Propagar los datos editados al siguiente paso
            alias,
            name,
            lastName,
            email,
            phone,
            document,
            documentType,
        };
        if (raw) baseParams.c = String(raw);
        router.push({ pathname: '/contacts/editContacts/step2', params: baseParams });
    }
}