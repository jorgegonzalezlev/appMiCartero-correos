import { Slot, usePathname, useRouter } from 'expo-router';
import React from 'react';
import Flow10Screen from './index';

const Flow10Layout = () => {
    const router = useRouter();
    const pathname = usePathname();

    const monto = '3.960';
    const discountEnabled = true; // dummy
    const discountTitle = 'Aliado bronce';
    const discountPercent = 10;
    const discountBaseText = 'en el total del envío';
    const discountMonto = '1.298';
    const totalEnvios = 1;
    const totalEnviosMonto = '11.990';
    const subtotalMonto = '15.980';
    const totalPagarMonto = '14.382';
    const transactionCode = '882099018134';
    const invoiceNumber = '521938';

    const handleIrAInicio = () => {
        router.replace('/root_container');
    };

    const handleIrASeguimiento = () => {
        router.push('/tracking');
    };

    const handleDetalleEnvioPress = () => {
        console.log('Navegando a detalles de envío');
        router.push('/mailbox/send_mailbox/flow_10_payment/details');
    };

    // Si no estamos en la ruta base de flow_10_payment, dejamos que los hijos se rendericen
    if (pathname !== '/mailbox/send_mailbox/flow_10_payment') {
        return <Slot />;
    }

    return (
        <Flow10Screen
            handleIrAInicio={handleIrAInicio}
            handleIrASeguimiento={handleIrASeguimiento}
            discountEnabled={discountEnabled}
            discountTitle={discountTitle}
            discountPercent={discountPercent}
            discountBaseText={discountBaseText}
            discountMonto={discountMonto}
            totalEnvios={totalEnvios}
            totalEnviosMonto={totalEnviosMonto}
            subtotalMonto={subtotalMonto}
            totalPagarMonto={totalPagarMonto}
            monto={monto}
            transactionCode={transactionCode}
            invoiceNumber={invoiceNumber}
            onDetalleEnvioPress={handleDetalleEnvioPress}
        />
    );
};

export default Flow10Layout;