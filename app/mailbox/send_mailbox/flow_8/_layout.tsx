import { useNavigation, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import Flow8Screen from './index';

const Flow8Layout = () => {
    const navigation = useNavigation();
    const router = useRouter();
    const [step, setStep] = useState(4);
    const [monto] = useState('3.960'); // Monto dummy
    const [montoSinDescuento] = useState('4.400'); // Monto sin descuento
    const [entregaEstimadaDias] = useState(2); // Días de entrega estimados
    const [tipoEnvio] = useState('Paquete Express Domicilio');
    const [descuentoActivo] = useState(true); // Cambiar a false para ocultar

    // Variables para InfoCards
    const [remitente] = useState('Dayana Domínguez');
    const [medidas] = useState('Bolsa S (0,5 max)');
    const [destino] = useState('Domicilio / 3 Montes 355 San Fernando');
    const [nombreReceptor] = useState('Michel Urrutia');
    const [rutReceptor] = useState('15.117.916-9');
    const [correoReceptor] = useState('correo@gmail.com');
    const [origen] = useState('Buzon Estación Central');

    // Autoformato de texto, para la card, que depende de los días de entrega
    const getEntregaText = () => {
        const dias = entregaEstimadaDias <= 1 ? '1 día hábil' : `${entregaEstimadaDias} días hábiles`;
        return `${dias}`;
    };

    const entregaTexto = getEntregaText();

    useEffect(() => {
        setStep(5);
    }, []);

    const handlePagar = () => {
        console.log('Flow 8 - Pagar presionado. Monto:', monto);
        
        // Navegar al Flow 9 (página de pago)
        router.push('/mailbox/send_mailbox/flow_9_payment');
    };

    const handleBack = () => {
        navigation.goBack();
    };

    const handleInfoPress = () => {
        console.log('logo info dias habiles presionado');
    };


    return (
        <Flow8Screen
            onPagar={handlePagar}
            onBack={handleBack}
            onInfoPress={handleInfoPress}
            step={step}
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

export default Flow8Layout;