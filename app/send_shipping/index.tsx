import BgLogo from '@/assets/svg/bg-logo';
import { SendShippingPrecargaLogo } from '@/assets/svg/send_shipping_precarga';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SendShippingScreenProps {
	onContinue: () => void;
	onBack: () => void;
}

const SendShippingScreen = ({ onContinue, onBack }: SendShippingScreenProps) => {
	const insets = useSafeAreaInsets();

	return (
		<View style={[styles.container, { paddingBottom: insets.bottom }]}> 
			<AppBar title="Precarga de envíos" onBack={onBack} />

			<ScrollView
				style={styles.scroll}
				contentContainerStyle={styles.scrollContent}
				showsVerticalScrollIndicator={false}
			>
				{/* Logo de fondo */}
				<View style={styles.bgLogoStyle}><BgLogo /></View>
				<View style={styles.content}>
					<SendShippingPrecargaLogo />
					<Text style={styles.title}>Comienza a Crear tu(s) envío(s)</Text>
					<Text style={styles.subtitle}>Aquí podrás crear hasta 15 envíos a todo Chile, ahorrando tiempo y accediendo a beneficios y descuentos.</Text>
				</View>
			</ScrollView>

            <View style={styles.bottomContainer}> 
				<Button
					text="Continuar"
					onPress={onContinue}
					disabled={false}
				/>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
        flex: 1,
        backgroundColor: ColorManager.secondary95,
    },
	scroll: {
		flex: 1,
	},
	scrollContent: {
		flexGrow: 1,
		paddingHorizontal: 24,
		paddingTop: 24,
		alignItems: 'center',
		justifyContent: 'center',
	},
	content: {
		alignItems: 'center',
		justifyContent: 'center',
		zIndex: 20,
	},
	title: {
		fontSize: 22,
		fontWeight: '500',
		lineHeight: 28,
		color: ColorManager.secondary20,
		marginVertical: 28,
		textAlign: 'center',
	},
	subtitle: {
		fontSize: 14,
		lineHeight: 20,
		color: ColorManager.onSurface,
		textAlign: 'center',
	},
	bottomContainer: {
		paddingHorizontal: 16,
		paddingTop: 16,
		paddingBottom: 16,
		backgroundColor: ColorManager.secondary95,
	},
    bgLogoStyle: {
        position: 'absolute', 
        height: '120%',
        width: '98%',
        marginHorizontal: 4,
        top: '10%',
        left: 0,
        right: 0,
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 10,
    }
});

export default SendShippingScreen;

