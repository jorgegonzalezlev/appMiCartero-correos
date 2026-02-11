import { MailboxReceptionData } from '@/components/ui/molecules/Mailbox_List_Reception';
import { useNavigation, useRouter } from 'expo-router';
import React from 'react';
import Flow3Screen from './index';
import usePreadmissionStore from "../../../../stores/admission/preadmission";
import useAdmission from '@/hooks/useAdmission';
import { Alert } from 'react-native';

const Flow3Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const { selectedPreadmissions, selectedIata } = usePreadmissionStore();
    const { checkAdmission, loading } = useAdmission();

    const mailboxData: MailboxReceptionData[] = selectedPreadmissions.map(p => ({
        title: p.nombreServicio || 'Envío',
        destino: p.etiqueta?.destinatario?.comuna || '',
        nombre: p.etiqueta?.destinatario?.nombre?.split(' ')[0] || '',
        apellido: p.etiqueta?.destinatario?.nombre?.split(' ').slice(1).join(' ') || '',
        rut: p.etiqueta?.destinatario?.rut || '',
        codigo: p.referencia || p.numSeguimiento || p.etiqueta?.numeroEnvio || ''
    }));

    const handleContinue = async () => {
        console.log('Flow 3 - Continuar presionado');
        
        if (selectedPreadmissions.length === 0) {
            Alert.alert("Error", "No hay envíos seleccionados");
            return;
        }

        if (!selectedIata) {
            Alert.alert("Error", "No se encontró el código del buzón");
            return;
        }

        let allSuccess = true;
        const failedEnvios: string[] = [];

        for (const preadmission of selectedPreadmissions) {
            const referencia = preadmission.referencia || preadmission.numSeguimiento || preadmission.etiqueta?.numeroEnvio;
            if (!referencia) {
                failedEnvios.push(preadmission.idEnvio || 'ID desconocido');
                allSuccess = false;
                continue;
            }

            const success = await checkAdmission(referencia, selectedIata);
            if (!success) {
                failedEnvios.push(referencia);
                allSuccess = false;
            }
        }

        if (allSuccess) {
            router.push('/mailbox/reception_mailbox/flow_4');
        } else {
            Alert.alert(
                "Error en la admisión",
                `No se pudo realizar la admisión de los siguientes envíos: ${failedEnvios.join(', ')}. Por favor intente nuevamente.`
            );
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleRescan = () => {
        router.push('/mailbox/reception_mailbox/flow_2');
    };

    return (
        <Flow3Screen 
            onContinue={handleContinue}
            onBack={handleBack}
            onRescan={handleRescan}
            mailboxData={mailboxData}
            loading={loading}
        />
    );
};

export default Flow3Layout;