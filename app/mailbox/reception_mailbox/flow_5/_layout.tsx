import { ColorManager } from '@/constants/ColorManager';
import { MailboxReceptionTrackingCardData } from '@/components/ui/molecules/Mailbox_reception_tracking_card';
import usePreadmissionStore from '@/stores/admission/preadmission';
import useTrackingsStore from '@/stores/tracking/trackings';
import { useTabNavigation } from '@/contexts/TabNavigationContext';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import Flow5Screen from './index';

export default function Flow5Layout() {
    const { selectedPreadmissions } = usePreadmissionStore();
    const { saveTracking } = useTrackingsStore();
    const { setSelectedTab } = useTabNavigation();

    // Mapeo de selectedPreadmissions a data para las cards
    const data: MailboxReceptionTrackingCardData[] = selectedPreadmissions.map((p, index) => ({
        title: p.nombreServicio || `Paquete ${index + 1}`,
        numeroTracking: p.referencia || p.numSeguimiento || p.etiqueta?.numeroEnvio || "",
        creationDate: `Creado el ${new Date().toLocaleDateString('es-CL')} a las ${new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}`
    }));

    // Lógica para el texto dinámico basado en la cantidad de envíos
    const enviosText = data.length === 1 ? "Envío creado con éxito" : "Envíos creados con éxito";

    // Funciones de navegación
    const handleSaveToTracking = async () => {
        console.log('Flow 5 - Guardar a seguimiento presionado');
        
        for (const preadmission of selectedPreadmissions) {
            const trackingNumber = preadmission.referencia || preadmission.numSeguimiento || preadmission.etiqueta?.numeroEnvio;
            
            if (trackingNumber) {
                const now = new Date();
                const formattedDate = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
                
                try {
                    await saveTracking({
                        alias: preadmission.nombreServicio || "Envío de buzón",
                        trackingNumber: trackingNumber,
                        date: formattedDate
                    });
                } catch (error) {
                    console.error('Error saving tracking:', error);
                }
            }
        }

        // Navegar a tracking independientemente del resultado del guardado (según requerimiento)
        setSelectedTab(2);
        router.replace('/root_container');
    };

    const handleGoToHome = () => {
        console.log('Flow 5 - Ir a inicio presionado');
        router.replace('/root_container');
    };

    return (
        <View style={{ flex: 1, backgroundColor: ColorManager.onPrimary }}>
            <Flow5Screen
                onSaveToTracking={handleSaveToTracking}
                onGoToHome={handleGoToHome}
                data={data}
                enviosText={enviosText}
            />
        </View>
    );
}