import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import Flow2Screen from './index';

const SendShippingFlow3Layout = () => {
	const navigation = useNavigation();
	const router = useRouter();
	const [step] = useState(2);
	
	// Valores dummy
	const [originCommune] = useState('RENGO');
	const [destinationCommune] = useState('SANTIAGO');
	const [weight] = useState('2.5');
	const [width] = useState('40');
	const [height] = useState('50');
	const [length] = useState('65');

	// Lista de servicios de ejemplo, en el futuro vendrá del backend son solo dummys
	const [serviceOptions] = useState([
		{
			id: 'service-1',
			packageTypeText: 'PAQUETE SUCURSAL',
			mainPrice: '$70.000',
			normalPrice: 'Precio normal $79.250',
			discountText: '(Dcto. Aliado Bronce Aplicado)',
			deliveryText: '2 días hábiles',
			showFastChip: true,
			showEconomicChip: true,
			allyLevels: [
				{ level: 'BRONCE', discount: '10% dscto', price: '$55.000' },
				{ level: 'PLATA', discount: '10% dscto', price: '$55.000' },
				{ level: 'ORO', discount: '10% dscto', price: '$55.000' },
				{ level: 'PLATINO', discount: '10% dscto', price: '$55.000' },
			],
		},
		{
			id: 'service-2',
			packageTypeText: 'PAQUETE SUCURSAL DOS',
			mainPrice: '$71.000',
			normalPrice: 'Precio normal $79.250',
				showFastChip: true,
				showEconomicChip: false,
			discountText: '(Dcto. Aliado Bronce Aplicado)',
			deliveryText: '3 días hábiles',
			allyLevels: [
				{ level: 'BRONCE', discount: '10% dscto', price: '$5.000' },
				{ level: 'PLATA', discount: '10% dscto', price: '$5.000' },
				{ level: 'ORO', discount: '10% dscto', price: '$5.000' },
				{ level: 'PLATINO', discount: '10% dscto', price: '$5.000' },
			],
		},
		{
			id: 'service-3',
			packageTypeText: 'PAQUETE SUCURSAL TRES',
			mainPrice: '$101.000',
			normalPrice: 'Precio normal $89.250',
				showFastChip: false,
				showEconomicChip: true,
			discountText: '(Dcto. Aliado Bronce Aplicado)',
			deliveryText: '3 días hábiles',
			allyLevels: [
				{ level: 'BRONCE', discount: '10% dscto', price: '$5.000' },
				{ level: 'ORO', discount: '10% dscto', price: '$5.000' },
			],
		},
		{
			id: 'service-4',
			packageTypeText: 'PAQUETE SUCURSAL CUATRO',
			mainPrice: '$101.000',
			normalPrice: 'Precio normal $89.250',
				showFastChip: false,
				showEconomicChip: false,
			discountText: '(Dcto. Aliado Bronce Aplicado)',
			deliveryText: '3 días hábiles',
		},
	]);

	const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
	const [selectedAllyLevel, setSelectedAllyLevel] = useState<{ serviceId: string; level: string } | null>(null);

	const handleSelectService = (id: string) => {
		setSelectedServiceId(id);
		setSelectedAllyLevel(null);
	};

	const handleSelectAllyLevel = (serviceId: string, level: string) => {
		setSelectedAllyLevel({ serviceId, level });
		console.log('Aliado seleccionado correctamente', { serviceId, level });
	};

	const handleContinue = () => {
		router.push('/send_shipping/flow_4');
	};

	const handleBack = () => {
		navigation.goBack();
	};

	return (
		<Flow2Screen
			onContinue={handleContinue}
			onBack={handleBack}
			step={step}
			originCommune={originCommune}
			destinationCommune={destinationCommune}
			weight={weight}
			width={width}
			height={height}
			length={length}
			serviceOptions={serviceOptions}
			selectedServiceId={selectedServiceId}
			onSelectService={handleSelectService}
			selectedAllyLevel={selectedAllyLevel}
			onSelectAllyLevel={handleSelectAllyLevel}
		/>
	);
};

export default SendShippingFlow3Layout;

