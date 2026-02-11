import { MailboxReceptionData } from '@/components/ui/molecules/Mailbox_List_Reception';
import usePreadmissionStore from '@/stores/admission/preadmission';
import useProfileStore from '@/stores/auth/profile';
import { useInformeRetiro } from '@/hooks/useInformeRetiro';
import { useNavigation, useRouter } from 'expo-router';
import React from 'react';
import Flow4Screen from '.';

const Flow4Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const { selectedPreadmissions } = usePreadmissionStore();
    const { name, last_name, doc, phone, mail } = useProfileStore();
    const { informaretiro, loading } = useInformeRetiro();

    // Mapeo de selectedPreadmissions a mailboxData
    const mailboxData: MailboxReceptionData[] = selectedPreadmissions.map((p, index) => ({
        title: p.nombreServicio || `Paquete ${index + 1}`,
        destino: p.etiqueta.destinatario.comuna,
        nombre: p.etiqueta.destinatario.nombre.split(' ')[0] || '',
        apellido: p.etiqueta.destinatario.nombre.split(' ').slice(1).join(' ') || '',
        rut: p.etiqueta.destinatario.rut,
        codigo: p.referencia || p.numSeguimiento || p.etiqueta?.numeroEnvio || ''
    }));

    const handleContinue = async () => {
        if (selectedPreadmissions.length > 0) {
            let allSuccess = true;
            
            for (const preadmission of selectedPreadmissions) {
                const success = await informaretiro({
                    codigoAdmision: preadmission.referencia || preadmission.numSeguimiento || preadmission.etiqueta?.numeroEnvio || '',
                    clienteRemitente: preadmission.etiqueta.nombreCliente || `${name} ${last_name}`,
                    centroRemitente: '', // Opcional, se puede dejar vacío si no hay dato
                    nombreRemitente: preadmission.etiqueta.remitente.nombre || `${name} ${last_name}`,
                    direccionRemitente: preadmission.etiqueta.remitente.direccion,
                    paisRemitente: 'Chile',
                    codigoPostalRemitente: '', // Opcional
                    comunaRemitente: preadmission.etiqueta.remitente.comuna,
                    rutRemitente: preadmission.etiqueta.rutRemitente || doc,
                    personaContactoRemitente: `${name} ${last_name}`,
                    telefonoContactoRemitente: phone.toString(),
                    fechaRetiro: new Date().toISOString().split('T')[0],
                    horaDesde: '09:00',
                    horaHasta: '18:00',
                    numeroBultos: preadmission.etiqueta.bultos || '1',
                    volumen: '1',
                    tipoServicio: preadmission.etiqueta.servicio
                });

                if (!success) {
                    allSuccess = false;
                    console.error('Error al informar retiro para:', preadmission.referencia);
                }
            }

            if (allSuccess) {
                router.push('/mailbox/reception_mailbox/flow_5');
            } else {
                // Opcionalmente navegar de todas formas si el flujo lo requiere o mostrar alerta
                router.push('/mailbox/reception_mailbox/flow_5');
            }
        } else {
            router.push('/mailbox/reception_mailbox/flow_5');
        }
    };

    const handleBack = () => {
        navigation.goBack();
    };

    return (
        <Flow4Screen 
            onContinue={handleContinue}
            onBack={handleBack}
            mailboxData={mailboxData}
            loading={loading}
        />
    );
};

export default Flow4Layout;