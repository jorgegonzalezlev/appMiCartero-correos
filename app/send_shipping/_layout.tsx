import { Slot, useNavigation, usePathname, useRouter } from 'expo-router';
import React from 'react';
import SendShippingScreen from './index';

const SendShippingLayout = () => {
	// Si en el futuro existen sub-rutas bajo /send_shipping,
	// este layout permitirá mostrarlas mediante <Slot />.

	const navigation = useNavigation();
	const router = useRouter();
	const pathname = usePathname();

	// Si no estamos en la ruta base, delegamos en las sub-rutas
	if (pathname !== '/send_shipping') {
		return <Slot />;
	}

	const handleContinue = () => {
		router.push('/send_shipping/flow_1');
	};

	return (
		<SendShippingScreen
			onContinue={handleContinue}
			onBack={navigation.goBack}
		/>
	);
};

export default SendShippingLayout;

