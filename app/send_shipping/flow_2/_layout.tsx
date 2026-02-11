import { Slot, Stack, useNavigation, usePathname, useRouter } from 'expo-router';
import React, { createContext, useContext, useState } from 'react';
import Flow2Screen from './index';

const SendShippingFlow2Layout = () => {
	const navigation = useNavigation();
	const router = useRouter();
	const pathname = usePathname();
	const [step] = useState(1);
	const [selectedCard, setSelectedCard] = useState<string | null>(null);
	const [bottomTexts] = useState<{ [key: string]: string | null }>({
		desde_punto_correos: null,
		desde_domicilio: null,
		hacia_domicilio: null,
		hacia_sucursal: null,
	});
	const [modalVisible, setModalVisible] = useState(false);

	const handleContinue = () => {
		router.push('/send_shipping/flow_3');
	};

	const handleBack = () => {
		navigation.goBack();
	};

	const handleSelectCard = (key: string) => {
		setSelectedCard(key);
	};

	const handleEditCard = (topText: string) => {
		console.log('Editar card:', topText);
	};

	const goToManualName = () => {
		router.push('/send_shipping/flow_2/manualName');
	};

	// Si no estamos en la ruta base de flow_10_payment, dejamos que los hijos se rendericen
	if (pathname !== '/send_shipping/flow_2') {
		return <Slot />;
	}

	const handleNombrePress = () => {
		setModalVisible(true);
	};

	const closeModal = () => {
		setModalVisible(false);
	};

	return (
		<Flow2Screen
			onContinue={handleContinue}
			onBack={handleBack}
			step={step}
			selectedCard={selectedCard}
			onSelectCard={handleSelectCard}
			bottomTexts={bottomTexts}
			onEditCard={handleEditCard}
			goToManualName={goToManualName}
			handleNombrePress={handleNombrePress}
			modalVisible={modalVisible}
			closeModal={closeModal}
		/>
	);
};

export default SendShippingFlow2Layout;

