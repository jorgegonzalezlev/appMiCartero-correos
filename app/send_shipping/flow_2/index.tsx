import { CasillaPostalGenerico } from '@/assets/svg/casillaPostalGenerico';
import { DestinoNombreGenerico } from '@/assets/svg/destinoNombreGenerico';
import { DomicilioLogoGenerico } from '@/assets/svg/domicilioLogoGenerico';
import { OrigenLogoGenerico } from '@/assets/svg/origenLogoGenerico';
import { SucursalGenerico } from '@/assets/svg/sucursalGenerico';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import InfoCard from '@/components/ui/molecules/info_card/info_card';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Flow2ScreenProps {
	onContinue: () => void;
	onBack: () => void;
	step: number;
	selectedCard: string | null;
	onSelectCard: (key: string) => void;
	bottomTexts: { [key: string]: string | null };
	onEditCard: (topText: string) => void;
	goToManualName: () => void;
	handleNombrePress: () => void;
	modalVisible: boolean;
	closeModal: () => void;
}

const SendShippingFlow2Screen = ({
	onContinue,
	onBack,
	step,
	selectedCard,
	onSelectCard,
	bottomTexts,
	onEditCard,
	goToManualName,
	handleNombrePress,
	modalVisible,
	closeModal,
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
								Origen y destino
							</Text>
						</View>

						<View style={styles.divider} />

						<View style={styles.cardQuestionContainer}>
							<Text style={styles.cardQuestion}>
								Selecciona el origen y destino
							</Text>

							<View style={styles.infoCard}>
								<Text style={styles.infoImportantText}>
									Importante: Para envíos con retiro a domicilio aplica solo para algunas comunas.
								</Text>

								<View style={styles.infoRow}>
									<MaterialIcons
										name="pin-drop"
										size={18}
										color={ColorManager.custom010}
									/>
									<Text style={styles.infoCommunesText}>
										Comunas disponibles
									</Text>
								</View>
							</View>
						</View>

						<Text style={styles.bottomImportantText}>
							Importante: Para enviar buzón debe ser hasta
							<Text style={styles.bottomImportantHighlight}> S o M </Text>
							o dimensiones tamaño máximo.
						</Text>

						{/* Desde donde envias card */}
						<View style={[styles.cardContainerChildren, styles.secondaryCard]}>
							<Text style={styles.sectionTitle}>
								¿Desde dónde envías?
							</Text>
							<Text style={styles.sectionSubtitle}>
								Ingresa a el destino de tu envío
							</Text>

							<View style={styles.infoCardsContainer}>
								<TouchableOpacity
									activeOpacity={0.8}
									onPress={() => onSelectCard('desde_punto_correos')}
								>
									<InfoCard
										leftIconCustom={<OrigenLogoGenerico />}
										topText="Desde un punto Correos"
										bottomText={bottomTexts['desde_punto_correos']}
										onEditPress={() => onEditCard('Desde un punto Correos')}
										selected={selectedCard === 'desde_punto_correos'}
									/>
								</TouchableOpacity>

								<TouchableOpacity
									activeOpacity={0.8}
									onPress={() => onSelectCard('desde_domicilio')}
								>
									<InfoCard
										leftIconCustom={<DomicilioLogoGenerico />}
										topText="Desde un domicilio"
										bottomText={bottomTexts['desde_domicilio']}
										onEditPress={() => onEditCard('Desde un domicilio')}
										selected={selectedCard === 'desde_domicilio'}
									/>
								</TouchableOpacity>
							</View>
						</View>

						{/* Hacia donde envias card */}
						<View style={[styles.cardContainerChildren, styles.secondaryCard]}>
							<Text style={styles.sectionTitle}>
								¿Hacia dónde envías?
							</Text>
							<Text style={styles.sectionSubtitle}>
								Ingresa a el destino de tu envío
							</Text>

							<View style={styles.infoCardsContainer}>
								<TouchableOpacity
									activeOpacity={0.8}
									onPress={() => onSelectCard('hacia_domicilio')}
								>
									<InfoCard
										leftIconCustom={<DomicilioLogoGenerico />}
										topText="Hacia un domicilio"
										bottomText={bottomTexts['hacia_domicilio']}
										onEditPress={() => onEditCard('Hacia un domicilio')}
										selected={selectedCard === 'hacia_domicilio'}
									/>
								</TouchableOpacity>

								<TouchableOpacity
									activeOpacity={0.8}
									onPress={() => onSelectCard('hacia_sucursal')}
								>
									<InfoCard
										leftIconCustom={<SucursalGenerico />}
										topText="Hacia un punto correos"
										bottomText={bottomTexts['hacia_sucursal']}
										onEditPress={() => onEditCard('Hacia una sucursal')}
										selected={selectedCard === 'hacia_sucursal'}
									/>
								</TouchableOpacity>

								<TouchableOpacity
									activeOpacity={0.8}
									onPress={() => onSelectCard('hacia_sucursal')}
								>
									<InfoCard
										leftIconCustom={<CasillaPostalGenerico />}
										topText="Hacia una casilla postal"
										bottomText={bottomTexts['hacia_casilla_postal']}
										onEditPress={() => onEditCard('Hacia una casilla postal')}
										selected={selectedCard === 'hacia_casilla_postal'}
									/>
								</TouchableOpacity>
							</View>

							{/* Quien recibe el envio */}
							<Text style={styles.sectionTitle}>
								¿Quien recibe el envío?
							</Text>
							<Text style={styles.sectionSubtitle}>
								Ingresa a los datos de quien recibirá el envío
							</Text>

							<View style={styles.infoCardsContainer}>
								<TouchableOpacity
									activeOpacity={0.8}
									onPress={handleNombrePress}
								>
									<InfoCard
										leftIconCustom={<DestinoNombreGenerico />}
										topText="Nombre"
										bottomText={bottomTexts['nombre']}
										onEditPress={handleNombrePress}
										selected={selectedCard === 'nombre'}
									/>
								</TouchableOpacity>
							</View>
						</View>

					</View>
				</View>
			</ScrollView>

			{/* Modal personalizado */}
			{modalVisible && (
				<View style={styles.modalOverlay}>
					<View style={styles.modalContainer}>
						<TouchableOpacity style={styles.modalOption} activeOpacity={0.8} onPress={goToManualName}>
							<View style={styles.modalOptionContent}>
								<View style={styles.modalTextColumn}>
									<Text style={styles.modalOptionTitle}>Ingreso Manual</Text>
									<Text style={styles.modalOptionSubtitle}>sin información</Text>
								</View>
								<MaterialIcons name="edit" size={24} color={ColorManager.secondary40} style={styles.modalEditIcon} />
							</View>
						</TouchableOpacity>
						<TouchableOpacity style={styles.modalOption} activeOpacity={0.8} onPress={closeModal}>
							<View style={styles.modalOptionContent}>
								<View style={styles.modalTextColumn}>
									<Text style={styles.modalOptionTitle}>Ingreso desde mis contactos</Text>
									<Text style={styles.modalOptionSubtitle}>sin información</Text>
								</View>
								<MaterialIcons name="edit" size={24} color={ColorManager.secondary40} style={styles.modalEditIcon} />
							</View>
						</TouchableOpacity>
						<TouchableOpacity onPress={closeModal} style={styles.modalCloseArea} activeOpacity={1} />
					</View>
				</View>
			)}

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
	cardContainerChildren: {
		width: '100%',
		borderRadius: 8,
		backgroundColor: ColorManager.secondary100,
		borderWidth: 1,
		borderColor: ColorManager.secondary70,
		paddingHorizontal: 16,
		paddingVertical: 16,
		// Sombra iOS
		shadowColor: '#000000',
		shadowOffset: { width: 0, height: 4 },
		shadowOpacity: 0.16,
		shadowRadius: 8,
		// Elevación Android
		elevation: 4,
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
	cardQuestion: {
		color: ColorManager.secondary20,
		fontWeight: '500',
		fontSize: 18,
		lineHeight: 21,
		letterSpacing: 0.1,
		textAlign: 'center',
		marginTop: 16,
		marginBottom: 16,
	},
	infoCard: {
		width: '100%',
		marginTop: 8,
		borderRadius: 8,
		backgroundColor: ColorManager.custom095,
		paddingHorizontal: 16,
		paddingVertical: 12,
	},
	infoImportantText: {
		color: ColorManager.custom010,
		fontWeight: '400',
		fontSize: 14,
		lineHeight: 21,
		letterSpacing: 0.25,
		marginBottom: 8,
	},
	infoRow: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 16,
		marginBottom: 16,
	},
	infoCommunesText: {
		marginLeft: 8,
		color: ColorManager.custom010,
		fontWeight: '500',
		fontSize: 14,
		lineHeight: 14,
		letterSpacing: 0.5,
	},
	secondaryCard: {
		marginTop: 16,
	},
	sectionTitle: {
		color: ColorManager.secondary20,
		fontWeight: '500',
		fontSize: 18,
		lineHeight: 21,
		letterSpacing: 0.1,
		textAlign: 'center',
	},
	sectionSubtitle: {
		marginTop: 8,
		marginBottom: 8,
		color: ColorManager.secondary20,
		fontWeight: '400',
		fontSize: 14,
		lineHeight: 21,
		letterSpacing: 0.25,
		textAlign: 'center',
	},
	infoCardsContainer: {
		marginTop: 16,
		marginBottom: 16,
	},
	bottomImportantText: {
		marginTop: 8,
		marginBottom: 8,
		color: ColorManager.tertiary10Merken,
		fontWeight: '400',
		fontSize: 14,
		lineHeight: 21,
		letterSpacing: 0.1,
		textAlign: 'center',
	},
	bottomImportantHighlight: {
		fontWeight: '700',
		color: ColorManager.tertiary10Merken,
	},
	bottomContainer: {
		paddingHorizontal: 16,
		paddingTop: 16,
		paddingBottom: 16,
		backgroundColor: ColorManager.secondary95,
	},
	// Modal styles
	modalOverlay: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		backgroundColor: 'rgba(0,0,0,0.3)',
		justifyContent: 'center',
		alignItems: 'center',
		zIndex: 1000,
	},
	modalContainer: {
		backgroundColor: '#fff',
		borderRadius: 12,
		padding: 24,
		minWidth: 280,
		alignItems: 'stretch',
		elevation: 8,
	},
	modalOption: {
		marginBottom: 16,
	},
	modalOptionContent: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'space-between',
	},
	modalTextColumn: {
		flexDirection: 'column',
		alignItems: 'flex-start',
		flex: 1,
	},
	modalOptionTitle: {
		color: ColorManager.secondary40,
		fontWeight: '600',
		fontSize: 14,
		lineHeight: 21,
		letterSpacing: 0.1,
	},
	modalOptionSubtitle: {
		color: ColorManager.secondary40,
		fontWeight: '400',
		fontSize: 12,
		lineHeight: 18,
		letterSpacing: 0.4,
	},
	modalEditIcon: {
		marginLeft: 16,
	},
	modalCloseArea: {
		height: 24,
	},
});

export default SendShippingFlow2Screen;