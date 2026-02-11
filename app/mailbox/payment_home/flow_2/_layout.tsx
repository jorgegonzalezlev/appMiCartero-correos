import { Slot, usePathname, useRouter } from 'expo-router';
import React from 'react';
import Flow2Screen from './index';

const Flow2Layout: React.FC = () => {
    const router = useRouter();
    const pathname = usePathname();

    const trackingNumber = '80000100001';

    const handleEntendido = () => {
        router.replace('/root_container');
    };

    if (pathname !== '/mailbox/payment_home/flow_2') {
        return <Slot />;
    }

    return (
        <Flow2Screen
            onEntendido={handleEntendido}
            trackingNumber={trackingNumber}
        />
    );
};

export default Flow2Layout;
