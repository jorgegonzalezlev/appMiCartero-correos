import AppBar from '@/components/ui/molecules/appbar';
import BgLogo from '@/assets/svg/bg-logo';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

interface PaymentItem {
	id: string;
	title: string;
	iconName: string;
}

interface PaymentHomeProps {
	paymentList: PaymentItem[];
	onPaymentPress: (id: string) => void;
 	onBack: () => void;
}

const PaymentHomeScreen: React.FC<PaymentHomeProps> = ({
	paymentList,
	onPaymentPress,
 	onBack,
}) => {
	return (
		<View style={styles.container}>
			<AppBar
				title="Procesos por finalizar"
				onBack={onBack}
			/>
			
			{/* Logo de fondo */}
            <View style={styles.bgLogoStyle}><BgLogo /></View>

			<View style={styles.content}>
				<ScrollView
					style={styles.scroll}
					contentContainerStyle={styles.contentContainer}
					bounces={false}
					showsVerticalScrollIndicator={false}
				>
					{paymentList.length > 0 ? (
						paymentList.map(item => (
							<TouchableOpacity
								key={item.id}
								style={styles.cardContainer}
								onPress={() => onPaymentPress(item.id)}
								activeOpacity={0.7}
							>
								<View style={styles.cardInnerRow}>
									<MaterialIcons
										name={item.iconName as any}
										size={18}
										color={ColorManager.custom020}
									/>

									<Text style={styles.cardText}>{item.title}</Text>

									<MaterialIcons
										name="chevron-right"
										size={24}
										color={ColorManager.secondary40}
									/>
								</View>
							</TouchableOpacity>
						))
					) : (
						<Text style={styles.emptyText}>
							No existen procesos finalizados actualmente
						</Text>
					)}
				</ScrollView>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: ColorManager.backgroundPrimary,
	},
	content: {
		flex: 1,
		zIndex: 11,
	},
	scroll: {
		flex: 1,
	},
	contentContainer: {
		paddingHorizontal: 24,
		paddingTop: 24,
		paddingBottom: 32,
	},
	sectionTitle: {
		fontSize: 16,
		fontWeight: '600',
		color: ColorManager.primary,
		marginBottom: 12,
	},
	cardContainer: {
		backgroundColor: ColorManager.secondary100,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: ColorManager.secondary80,
		paddingHorizontal: 12,
		paddingVertical: 10,
        marginBottom: 12,
	},
	cardInnerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	cardText: {
		flex: 1,
		marginLeft: 12,
		marginRight: 12,
		fontSize: 12,
		fontWeight: '400',
		lineHeight: 18,
		letterSpacing: 0.4,
		color: ColorManager.secondary40,
	},
	emptyText: {
		marginTop: 16,
		fontSize: 14,
		fontWeight: '400',
		color: ColorManager.secondary40,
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

export default PaymentHomeScreen;

