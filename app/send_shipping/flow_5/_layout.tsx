import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import Flow5Screen from './index';

// Aun no se sabe los datos, deje esto como dummy data
const DUMMY_LIST = [
	{ id: '1', name: 'Sofía', lastname: 'Ramírez', rut: '19.234.567-8', monto: 12000 },
	{ id: '2', name: 'Diego', lastname: 'Torres', rut: '18.123.456-7', monto: 54000 },
	{ id: '3', name: 'Valentina', lastname: 'Castro', rut: '17.987.654-3', monto: 32000 },
	{ id: '4', name: 'Matías', lastname: 'Herrera', rut: '16.876.543-2', monto: 15000 },
	{ id: '5', name: 'Camila', lastname: 'Rojas', rut: '15.765.432-1', monto: 8000 },
	{ id: '6', name: 'Felipe', lastname: 'Morales', rut: '14.654.321-9', monto: 27000 },
	{ id: '7', name: 'Isabella', lastname: 'Muñoz', rut: '13.543.210-8', monto: 60000 },
	{ id: '8', name: 'Tomás', lastname: 'Paredes', rut: '12.432.109-7', monto: 45000 },
	{ id: '9', name: 'Antonia', lastname: 'Silva', rut: '11.321.098-6', monto: 9000 },
	{ id: '10', name: 'Lucas', lastname: 'Soto', rut: '10.210.987-5', monto: 38000 },
	{ id: '11', name: 'Martina', lastname: 'Fuentes', rut: '9.109.876-4', monto: 22000 },
	{ id: '12', name: 'Sebastián', lastname: 'Reyes', rut: '8.098.765-3', monto: 17000 },
].map(item => ({ ...item, fullName: `${item.name} ${item.lastname}` }));

const today = new Date();
const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
const formattedDate = `Hoy ${today.getDate()} ${months[today.getMonth()]}, ${today.getFullYear()}`;

const SendShippingFlow5Layout = () => {
	const navigation = useNavigation();
	const router = useRouter();
	const [step] = useState(1);
	const [selectedIds, setSelectedIds] = useState<string[]>([]);
	const totalEnvios = DUMMY_LIST.length;

	const handleContinue = () => {
		router.push('/send_shipping/flow_6_payment');
	};

	const handleBack = () => {
		navigation.goBack();
	};

	const handleSelect = (id: string) => {
		setSelectedIds(prev =>
			prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
		);
	};

	const handleExpandMore = () => {
		console.log('expand-more tocado');
	};
	const handleTruckPlus = () => {
		console.log('truck-plus tocado');
	};
	const handleTune = () => {
		console.log('tune tocado');
	};

	const handleAssignmentTurnedIn = (id: string) => {
		console.log('assignment-turned-in tocado', id);
	};
	const handleMoreVert = (id: string) => {
		console.log('more-vert tocado', id);
	};

	return (
		<Flow5Screen
			onContinue={handleContinue}
			onBack={handleBack}
			step={step}
			listPaymentShipping={DUMMY_LIST}
			formattedDate={formattedDate}
			totalEnvios={totalEnvios}
			selectedIds={selectedIds}
			onSelect={handleSelect}
			isContinueDisabled={selectedIds.length === 0}
			onExpandMore={handleExpandMore}
			onTruckPlus={handleTruckPlus}
			onTune={handleTune}
			onAssignmentTurnedIn={handleAssignmentTurnedIn}
			onMoreVert={handleMoreVert}
		/>
	);
};

export default SendShippingFlow5Layout;

