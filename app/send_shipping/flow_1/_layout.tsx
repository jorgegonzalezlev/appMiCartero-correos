import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import Flow1Screen from './index';

type ShippingOption = 'package' | 'frequent';
type SizeOption = 'S' | 'M' | 'L' | 'custom';

const SendShippingFlow1Layout = () => {
	const navigation = useNavigation();
	const router = useRouter();
	const [step] = useState(0);
	const [selectedOption, setSelectedOption] = useState<ShippingOption | null>(null);
	const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
	const [isCustomModalVisible, setIsCustomModalVisible] = useState(false);
	const [customWidth, setCustomWidth] = useState('');
	const [customHeight, setCustomHeight] = useState('');
	const [customLength, setCustomLength] = useState('');
	const [customWeight, setCustomWeight] = useState('');
	const [customSubtitle, setCustomSubtitle] = useState('Ingresa Valores');
	const isFrequentOptionDisabled = true;

	const handleContinue = () => {
		router.push('/send_shipping/flow_2');
	};

	const handleBack = () => {
		navigation.goBack();
	};

	const handleSelectOption = (option: ShippingOption) => {
		if (option === 'frequent' && isFrequentOptionDisabled) {
			return;
		}
		setSelectedOption((current) => (current === option ? null : option));
	};

	const handleSelectSize = (size: SizeOption) => {
		setSelectedSize(size);
		if (size === 'custom') {
			setIsCustomModalVisible(true);
		}
	};

	const handleKnowSize = () => {
		console.log('Conocer Talla');
	};

	const handleCloseCustomModal = () => {
		setIsCustomModalVisible(false);
	};

	const isAcceptEnabled = !!(customWidth && customHeight && customLength && customWeight);

	const handleAcceptCustomSize = () => {
		if (!isAcceptEnabled) return;
		setCustomSubtitle(`${customWidth} x ${customHeight} x ${customLength}`);
		setIsCustomModalVisible(false);
	};

	return (
		<Flow1Screen
			onContinue={handleContinue}
			onBack={handleBack}
			step={step}
			selectedOption={selectedOption}
			onSelectOption={handleSelectOption}
			isFrequentOptionDisabled={isFrequentOptionDisabled}
			selectedSize={selectedSize}
			onSelectSize={handleSelectSize}
			onKnowSize={handleKnowSize}
			customSubtitle={customSubtitle}
			isCustomModalVisible={isCustomModalVisible}
			customWidth={customWidth}
			customHeight={customHeight}
			customLength={customLength}
			customWeight={customWeight}
			onChangeCustomWidth={setCustomWidth}
			onChangeCustomHeight={setCustomHeight}
			onChangeCustomLength={setCustomLength}
			onChangeCustomWeight={setCustomWeight}
			onCloseCustomModal={handleCloseCustomModal}
			onAcceptCustomSize={handleAcceptCustomSize}
			isAcceptEnabled={isAcceptEnabled}
		/>
	);
};

export default SendShippingFlow1Layout;

