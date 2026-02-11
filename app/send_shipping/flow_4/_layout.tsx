import { useNavigation, useRouter } from 'expo-router';
import React, { useState } from 'react';
import Flow2Screen from './index';

const SendShippingFlow4Layout = () => {
	const navigation = useNavigation();
	const router = useRouter();

	const [detail, setDetail] = useState('');
	const [value, setValue] = useState('');
	const [receiptNumber, setReceiptNumber] = useState('');
	const isContinueDisabled = !detail || !value || !receiptNumber;
	const step = isContinueDisabled ? 3 : 4;

	const handleContinue = () => {
		router.push('/send_shipping/flow_5');
	};

	const handleBack = () => {
		navigation.goBack();
	};

	const handleInfoLinkPress = (text: string) => {
		console.log('Info link pressed:', text);
	};

	return (
		<Flow2Screen
			onContinue={handleContinue}
			onBack={handleBack}
			step={step}
			onInfoLinkPress={handleInfoLinkPress}
			detail={detail}
			setDetail={setDetail}
			value={value}
			setValue={setValue}
			receiptNumber={receiptNumber}
			setReceiptNumber={setReceiptNumber}
			isContinueDisabled={isContinueDisabled}
		/>
	);
};

export default SendShippingFlow4Layout;

