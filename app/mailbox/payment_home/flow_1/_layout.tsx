import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React from 'react';
import Flow1Screen from './index';

const Flow1Layout: React.FC = () => {
    const router = useRouter();
    const navigation = useNavigation();
    const pathname = usePathname();

    const handleBack = () => {
        navigation.goBack();
    };

    const handleFinalizarAdmision = () => {
        router.push('/mailbox/payment_home/flow_2');
    };

    const handleInfoPreadmision = () => {
        console.log("Información de preadmisión presionada");
    };

    if (pathname !== '/mailbox/payment_home/flow_1') {
        return <Slot />;
    }

    return (
        <Flow1Screen
            onBack={handleBack}
            onFinalizarAdmision={handleFinalizarAdmision}
            onFinishPreadmisionInfo={handleInfoPreadmision}
        />
    );
};

export default Flow1Layout;
