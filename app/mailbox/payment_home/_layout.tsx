import { Slot, usePathname, useRouter } from 'expo-router';
import React from 'react';
import PaymentHomeScreen from './index';

interface PaymentItem {
	id: string;
	title: string;
	iconName: string;
}

const PaymentHomeLayout: React.FC = () => {
	const router = useRouter();
	const pathname = usePathname();

	const paymentList: PaymentItem[] = [
		{
			id: '1',
			title: 'Envio S Pagado vía transbank',
			iconName: 'timelapse',
		},
        {
			id: '2',
			title: 'Envio S Pagado vía transbank - Prueba de texto largo',
			iconName: 'timelapse',
		},
	];

	const handlePaymentPress = (_itemId: string) => {
		router.push('/mailbox/payment_home/flow_1');
	};
	
	const handleBack = () => {
		router.back();
	};

	if (pathname !== '/mailbox/payment_home') {
		return <Slot />;
	}

	return (
		<PaymentHomeScreen
			paymentList={paymentList}
			onPaymentPress={handlePaymentPress}
			onBack={handleBack}
		/>
	);
};

export default PaymentHomeLayout;

