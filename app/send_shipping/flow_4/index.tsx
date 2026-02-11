import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from '@/components/ui/atoms/MerkenInput';
import AppBar from '@/components/ui/molecules/appbar';
import InfoLinkRow from '@/components/ui/molecules/info_link_row';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Flow2ScreenProps {
	onContinue: () => void;
	onBack: () => void;
	step: number;
	onInfoLinkPress: (text: string) => void;
	detail: string;
	setDetail: (v: string) => void;
	value: string;
	setValue: (v: string) => void;
	receiptNumber: string;
	setReceiptNumber: (v: string) => void;
	isContinueDisabled: boolean;
}

const SendShippingFlow4Screen = ({
	onContinue,
	onBack,
	step,
	onInfoLinkPress,
	detail,
	setDetail,
	value,
	setValue,
	receiptNumber,
	setReceiptNumber,
	isContinueDisabled,
}: Flow2ScreenProps) => {
	const insets = useSafeAreaInsets();
	return (
		<View style={[styles.container, { paddingBottom: insets.bottom }]}>
			<AppBar title="Creación de envíos" onBack={onBack} />

			<ScrollView>
				<View style={styles.stepperContainer}>
					<SteperRecovery
						activeStep={step}
						labels={["Tipo de envío", "Origen y destino", "Servicio", "Información"]}
						icons={["view-in-ar", "fmd-good", "manage-accounts", "info-outline"]}
					/>
				</View>

				<View style={styles.content}>
					<View style={styles.cardContainer}>
						<View style={styles.cardHeaderRow}>
							<Text style={styles.cardTitle}>
								Información
							</Text>
						</View>

						<View style={styles.divider} />

						<View style={styles.formContainer}>
							<View style={styles.innerCard}>
								<TextInput
									label="Detalle del envío *"
									value={detail}
									onChangeText={setDetail}
									success={!!detail}
									trailing={!!detail ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
								/>

								<Text style={styles.infoText}>
									Si tu envío es de un valor superior a $50.000 puedes incorporar el n° de boleta del producto.
								</Text>

								<View style={styles.rowInputs}>
									<View style={styles.rowInputItem}>
										<TextInput
											label="Valor"
											value={value}
											onChangeText={text => {
												const filtered = text.replace(/[^0-9.,]/g, '');
												setValue(filtered);
											}}
											success={!!value}
											trailing={!!value ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
										/>
									</View>
									<View style={styles.rowInputItem}>
										<TextInput
											label="N° de boleta"
											value={receiptNumber}
											onChangeText={setReceiptNumber}
											success={!!receiptNumber}
											trailing={!!receiptNumber ? <MaterialIcons name="check" size={20} color="#37994C" /> : undefined}
										/>
									</View>
								</View>
							</View>
						</View>

						<View style={styles.formContainer}>
							<View style={styles.innerCard}>
								<InfoLinkRow
									text="Politicas de indemnización"
									onPress={() => onInfoLinkPress('Politicas de indemnización')}
									style={{ marginTop: 8, marginBottom: 8 }}
								/>
								<InfoLinkRow
									text="Información de envíos"
									onPress={() => onInfoLinkPress('Información de envíos')}
									style={{ marginTop: 8, marginBottom: 8 }}
								/>
								<InfoLinkRow
									text="Información de mercancías peligrosas"
									iconName="warning-amber"
									onPress={() => onInfoLinkPress('Información de mercancías peligrosas')}
									style={{ marginTop: 8, marginBottom: 8 }}
								/>
							</View>
						</View>
					</View>
				</View>
			</ScrollView>

			<View style={styles.bottomContainer}>
				<Button
					text="Continuar"
					onPress={onContinue}
					disabled={isContinueDisabled}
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
	stepperContainer: {
		marginTop: 16,
		marginBottom: 32,
	},
	content: {
		paddingHorizontal: 16,
		paddingBottom: 24,
	},
	cardContainer: {
		width: '100%',
		borderRadius: 8,
		backgroundColor: ColorManager.secondary100,
		paddingHorizontal: 16,
		paddingVertical: 16,
	},
	cardHeaderRow: {
		alignItems: 'flex-start',
	},
	cardTitle: {
		color: ColorManager.primary,
		fontSize: 22,
		fontWeight: '600',
		lineHeight: 28,
		textAlign: 'left',
	},
	divider: {
		height: 1,
		backgroundColor: ColorManager.secondary70,
		marginVertical: 8,
	},
	formContainer: {
		marginTop: 16,
	},
	innerCard: {
		borderRadius: 8,
		borderWidth: 1,
		borderColor: ColorManager.secondary90,
		paddingHorizontal: 16,
		paddingVertical: 16,
		backgroundColor: ColorManager.secondary100,
	},
	infoText: {
		marginTop: 8,
		marginBottom: 12,
		color: ColorManager.secondary40,
		fontWeight: '400',
		fontSize: 12,
		lineHeight: 21,
		letterSpacing: 0.25,
	},
	rowInputs: {
		flexDirection: 'row',
		columnGap: 16,
	},
	rowInputItem: {
		flex: 1,
	},
	bottomContainer: {
		paddingHorizontal: 16,
		paddingTop: 16,
		paddingBottom: 16,
		backgroundColor: ColorManager.secondary95,
	},
});

export default SendShippingFlow4Screen;