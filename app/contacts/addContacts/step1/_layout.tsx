import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {formatRut, validateRut} from '@/common/utils/rut';
import AddContactsScreen from './index';
import useAddContactWizard from '@/stores/contacts/addContactWizard';

export default function AddContactsLayout() {
    const router = useRouter();
    const wizard = useAddContactWizard();
    
    // Estados para los campos
    const [alias, setAlias] = useState(wizard.alias);
    const [name, setName] = useState(wizard.contact_name);
    const [lastName, setLastName] = useState(wizard.contact_lastName);
    const [documentType, setDocumentType] = useState(wizard.documentType || 'RUT'); // 'RUT' o 'PASSPORT'
    const [document, setDocument] = useState(wizard.contact_nid || '');
    const [phone, setPhone] = useState(wizard.contact_phone || '');
    const [email, setEmail] = useState(wizard.contact_email || '');

    // Estados de validación
    const [emailError, setEmailError] = useState(false);
    const [emailSuccess, setEmailSuccess] = useState(false);
    const [documentError, setDocumentError] = useState(false);
    const [documentSuccess, setDocumentSuccess] = useState(false);
    const [phoneError, setPhoneError] = useState(false);
    const [phoneSuccess, setPhoneSuccess] = useState(false);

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

    // Precarga y validación inicial de tipo de documento
    useEffect(() => {
        setDocumentType('RUT');
        wizard.setField('documentType', 'RUT');
        if (wizard.contact_nid) {
            const formatted = formatRut(wizard.contact_nid);
            setDocument(formatted);
            wizard.setField('contact_nid', formatted);
        }
        if (wizard.contact_phone) {
            const formatted = formatClPhoneVisual(wizard.contact_phone);
            setPhone(formatted);
            wizard.setField('contact_phone', formatted);
        }
    }, []);

    // Validación de documento (RUT)
    useEffect(() => {
        if (document.length > 0) {
            const isValid = validateRut(document);
            setDocumentSuccess(isValid);
            setDocumentError(!isValid);
        } else {
            setDocumentSuccess(false);
            setDocumentError(false);
        }
    }, [document]);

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

    // Validación de teléfono: éxito cuando hay 8 dígitos locales (después del 9)
    useEffect(() => {
        const localDigits = phone.replace(/\D/g, '').replace(/^56/, '').replace(/^0/, '').replace(/^9/, '').slice(0, 8);
        const isValid = localDigits.length === 8;
        setPhoneSuccess(isValid);
        setPhoneError(!isValid && phone.length > 0);
    }, [phone]);

    return (
        <AddContactsScreen
            alias={alias}
            setAlias={(v)=>{ 
                const filtered = v.replace(/[0-9]/g, "");
                setAlias(filtered); 
                wizard.setField('alias', filtered); 
            }}
            name={name}
            setName={(v)=>{ setName(v); wizard.setField('contact_name', v); }}
            lastName={lastName}
            setLastName={(v)=>{ setLastName(v); wizard.setField('contact_lastName', v); }}
            documentType={documentType}
            setDocumentType={(v)=>{ 
                setDocumentType(v); 
                wizard.setField('documentType', v); 
                // Al cambiar el tipo, eliminamos la precarga del campo dejándolo vacío para ingresar uno nuevo
                setDocument('');
                wizard.setField('contact_nid', '');
            }}
            document={document}
            setDocument={(v)=>{ setDocument(v); wizard.setField('contact_nid', v); }}
            phone={phone}
            setPhone={(v)=>{ 
                const formatted = formatClPhoneVisual(v);
                setPhone(formatted); 
                wizard.setField('contact_phone', formatted); 
            }}
            email={email}
            setEmail={(v)=>{ setEmail(v); wizard.setField('contact_email', v); }}
            emailError={emailError}
            emailSuccess={emailSuccess}
            documentError={documentError}
            documentSuccess={documentSuccess}
            phoneError={phoneError}
            phoneSuccess={phoneSuccess}
            handleContinue={handleContinue}
        />
    );

    function handleContinue() {
        // Persistimos en wizard antes de continuar
        wizard.setField('alias', alias);
        wizard.setField('contact_name', name);
        wizard.setField('contact_lastName', lastName);
        wizard.setField('documentType', documentType);
        wizard.setField('contact_nid', document);
        wizard.setField('contact_phone', phone);
        wizard.setField('contact_email', email);
        router.push('/contacts/addContacts/step2');
    }
}