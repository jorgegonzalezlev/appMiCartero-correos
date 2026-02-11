import { useNavigation } from 'expo-router';
import React from 'react';
import Flow10DetailsScreen from './index';

const Flow10DetailsLayout = () => {
    const navigation = useNavigation();

    const handleBack = () => {
        navigation.goBack();
    };

    // Datos dummy de ejemplo para el detalle de envío
    const monto = '3.960';
    const montoSinDescuento = '4.400';
    const entregaTexto = '2 días hábiles';
    const tipoEnvio = 'Paquete Express Domicilio';
    const descuentoActivo = true;

    const remitente = 'Dayana Domínguez';
    const medidas = 'Bolsa S (0,5 max)';
    const destino = 'Domicilio / 3 Montes 355, San Fernando';
    const nombreReceptor = 'Michel Urrutia';
    const rutReceptor = '15.117.916-9';
    const correoReceptor = 'correo@gmail.com';
    const origen = 'Buzón Estación Central';

    return (
        <Flow10DetailsScreen
            onBack={handleBack}
            monto={monto}
            montoSinDescuento={montoSinDescuento}
            entregaTexto={entregaTexto}
            tipoEnvio={tipoEnvio}
            descuentoActivo={descuentoActivo}
            remitente={remitente}
            medidas={medidas}
            destino={destino}
            nombreReceptor={nombreReceptor}
            rutReceptor={rutReceptor}
            correoReceptor={correoReceptor}
            origen={origen}
        />
    );
};

export default Flow10DetailsLayout;
