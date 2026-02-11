import CustomChip from '@/components/ui/atoms/chip';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type AllyLevel = {
	level: string;
	discount: string;
	price: string;
};

type ServiceOption = {
	id: string;
	packageTypeText: string;
	mainPrice: string;
	normalPrice: string;
	discountText: string;
	deliveryText: string;
	showFastChip: boolean;
	showEconomicChip: boolean;
	allyLevels?: AllyLevel[];
};

interface Flow2ScreenProps {
	onContinue: () => void;
	onBack: () => void;
	step: number;
	originCommune: string;
	destinationCommune: string;
	weight: string;
	width: string;
	height: string;
	length: string;
	serviceOptions: ServiceOption[];
	selectedServiceId: string | null;
	onSelectService: (id: string) => void;
	selectedAllyLevel: { serviceId: string; level: string } | null;
	onSelectAllyLevel: (serviceId: string, level: string) => void;
}

const SendShippingFlow3Screen = ({
	onContinue,
	onBack,
	step,
	originCommune,
	destinationCommune,
	weight,
	width,
	height,
	length,
	serviceOptions,
	selectedServiceId,
	onSelectService,
	selectedAllyLevel,
	onSelectAllyLevel,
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
								Servicio
							</Text>
						</View>

						<View style={styles.divider} />

						<View style={styles.cardQuestionContainer}>
							<Text style={styles.servicesTitle}>
								Servicios disponibles
							</Text>

							<Text style={styles.routeText}>
								{originCommune} → {destinationCommune}
							</Text>

							<Text style={styles.routeText}>
								PESO {weight} KGS, {width} X {height} x {length}
							</Text>
						</View>

						{serviceOptions.map((service) => (
							<TouchableOpacity
								key={service.id}
								activeOpacity={0.9}
								onPress={() => onSelectService(service.id)}
							>
								<View
									style={[
										styles.cardContainerChildren,
										selectedServiceId === service.id && styles.cardContainerChildrenSelected,
									]}
								>
									<View style={styles.chipsRow}>
										{service.showFastChip && (
											<CustomChip text="+ Rápido" topNoBorder />
										)}
										{service.showEconomicChip && (
											<CustomChip
												text="+ Económico"
												backgroundColor={ColorManager.custom195Merken}
												textColor={ColorManager.secondary140}
												topNoBorder
											/>
										)}
									</View>
									<Text style={styles.packageTypeText}>
										{service.packageTypeText}
									</Text>
									<Text>
										<Text style={styles.mainPriceText}>{service.mainPrice} </Text>
										<Text style={styles.normalPriceText}>{service.normalPrice}</Text>
									</Text>
									<Text style={styles.discountText}>
										{service.discountText}
									</Text>
									<View style={styles.deliveryContainer}>
										<InfoSnackbarAlert
											backgroundColor={ColorManager.tertiaryContainer}
											textColor={ColorManager.tertiary20Merken}
											mixedText="Entrega estimada: "
											styledText={service.deliveryText}
											styledTextStyle={styles.deliveryBoldText}
										/>
									</View>
									{service.allyLevels && service.allyLevels.length > 0 && (
										<>
											<Text style={styles.alliesText}>
												Valores para Aliados (Dscto. preferencial)
											</Text>
											<View style={styles.alliesCardsRow}>
												{service.allyLevels.slice(0, 4).map((ally) => {
													const levelUpper = ally.level.toUpperCase();
													let backgroundColor: string = ColorManager.custom099;
													let textColor: string = ColorManager.custom020;

													if (levelUpper === 'PLATA') {
														backgroundColor = ColorManager.secondary100;
														textColor = ColorManager.secondary30;
													} else if (levelUpper === 'ORO') {
														backgroundColor = ColorManager.custom020;
														textColor = ColorManager.custom099;
													} else if (levelUpper === 'PLATINO') {
														backgroundColor = ColorManager.secondary50;
														textColor = ColorManager.secondary90;
													}

													return (
														<TouchableOpacity
															key={ally.level}
															activeOpacity={0.9}
															disabled={true}
															// LO COMENTE, POR SI LES DA EN UN FUTURO HACER QUE EL ALIADOS SE PUEDA SELECCIONAR
															// SI HAY QUE HABILITARLO, SOLO DESCOMENTAR ESTO Y PONER DISABLED EN FALSE
															// onPress={() => {
															//     if (selectedServiceId !== service.id) return;
															//     onSelectAllyLevel(service.id, levelUpper);
															// }}
														>
															<View
																style={[
																	styles.allyCard,
																	selectedAllyLevel &&
																	selectedAllyLevel.serviceId === service.id &&
																	selectedAllyLevel.level.toUpperCase() === levelUpper &&
																	styles.allyCardSelected,
																	{ backgroundColor },
																]}
															>
																<Text style={[styles.allyCardTitle, { color: textColor }]}>{levelUpper}</Text>
																<Text style={[styles.allyCardDiscount, { color: textColor }]}>{ally.discount}</Text>
																<Text style={[styles.allyCardPrice, { color: textColor }]}>{ally.price}</Text>
															</View>
														</TouchableOpacity>
													);
												})}
											</View>
										</>
									)}
								</View>
							</TouchableOpacity>
						))}
					</View>
				</View>
			</ScrollView>

			<View style={styles.bottomContainer}>
				<Button
					text="Continuar"
					onPress={onContinue}
					disabled={!selectedServiceId}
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
	cardQuestionContainer: {
		alignItems: 'center',
		justifyContent: 'center',
	},
	servicesTitle: {
		color: ColorManager.secondary20,
		fontWeight: '500',
		fontSize: 16,
		lineHeight: 21,
		letterSpacing: 0.1,
		textAlign: 'center',
		marginTop: 39,
	},
	routeText: {
		color: ColorManager.primary,
		fontWeight: '500',
		fontSize: 12,
		lineHeight: 14,
		letterSpacing: 0.5,
		textAlign: 'center',
		marginTop: 8,
	},
	cardContainerChildren: {
		width: '100%',
		borderRadius: 8,
		backgroundColor: ColorManager.secondary100,
		borderWidth: 1,
		borderColor: ColorManager.secondary70,
		paddingHorizontal: 16,
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.16,
		shadowRadius: 8,
		elevation: 4,
		marginTop: 16,
	},
	cardContainerChildrenSelected: {
		borderColor: ColorManager.primary80,
	},
	packageTypeText: {
		color: ColorManager.primary,
		fontWeight: '500',
		fontSize: 12,
		lineHeight: 14,
		letterSpacing: 0.5,
		textTransform: 'uppercase',
		marginTop: 16,
		marginBottom: 8,
	},
	mainPriceText: {
		color: ColorManager.secondary20,
		fontWeight: '700',
		fontSize: 24,
		lineHeight: 32,
	},
	normalPriceText: {
		color: ColorManager.secondary20,
		fontWeight: '400',
		fontSize: 12,
		lineHeight: 18,
		letterSpacing: 0.4,
	},
	discountText: {
		marginTop: 8,
		color: ColorManager.custom020,
		fontWeight: '400',
		fontSize: 12,
		lineHeight: 18,
		letterSpacing: 0.4,
	},
	alliesText: {
		marginBottom: 10,
		color: ColorManager.secondary20,
		fontWeight: '400',
		fontSize: 12,
		lineHeight: 18,
		letterSpacing: 0.4,
		textAlign: 'center',
	},
	deliveryContainer: {
		marginTop: 8,
		marginBottom: 24,
	},
	deliveryBoldText: {
		fontWeight: 'bold',
	},
	alliesCardsRow: {
		flexDirection: 'row',
		columnGap: 8,
		marginBottom: 16,
	},
	allyCard: {
		flex: 1,
		borderRadius: 8,
		borderWidth: 1,
		borderColor: 'transparent',
		paddingVertical: 8,
		paddingHorizontal: 4,
	},
	allyCardSelected: {
		borderColor: ColorManager.primary80,
	},
	allyCardTitle: {
		fontWeight: '700',
		fontSize: 10,
		lineHeight: 14,
		letterSpacing: 0.1,
		textAlign: 'center',
		textTransform: 'uppercase',
	},
	allyCardDiscount: {
		fontWeight: '400',
		fontSize: 10,
		lineHeight: 14,
		letterSpacing: 0.1,
		textAlign: 'center',
	},
	allyCardPrice: {
		fontWeight: '700',
		fontSize: 10,
		lineHeight: 14,
		letterSpacing: 0.1,
		textAlign: 'center',
	},
	chipsRow: {
		flexDirection: 'row',
		justifyContent: 'flex-end',
		columnGap: 8,
	},
	bottomContainer: {
		paddingHorizontal: 16,
		paddingTop: 16,
		paddingBottom: 16,
		backgroundColor: ColorManager.secondary95,
	},
});

export default SendShippingFlow3Screen;