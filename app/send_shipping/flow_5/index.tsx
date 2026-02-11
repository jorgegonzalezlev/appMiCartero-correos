import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
interface Flow5ScreenProps {
	onContinue: () => void;
	onBack: () => void;
	step: number;
	listPaymentShipping: { id: string; fullName: string }[];
	formattedDate: string;
	totalEnvios: number;
	selectedIds: string[];
	onSelect: (id: string) => void;
	isContinueDisabled: boolean;
	onExpandMore: () => void;
	onTruckPlus: () => void;
	onTune: () => void;
	onAssignmentTurnedIn: (id: string) => void;
	onMoreVert: (id: string) => void;
}

const SendShippingFlow5Screen = ({ onContinue, onBack, step, listPaymentShipping, formattedDate, totalEnvios, selectedIds, onSelect, isContinueDisabled, onExpandMore, onTruckPlus, onTune, onAssignmentTurnedIn, onMoreVert }: Flow5ScreenProps) => {
	const insets = useSafeAreaInsets();

	return (
		<View style={[styles.container, { paddingBottom: insets.bottom }]}> 
			<AppBar title="Precarga de envío" onBack={onBack} />
			<FlatList
				data={listPaymentShipping}
				keyExtractor={item => item.id}
				style={styles.content}
				ListHeaderComponent={
					<View style={styles.headerRow}>
						{/* Icono date range */}
						<MaterialIcons name="date-range" size={24} color={ColorManager.secondary40} />
						{/* Column textos */}
						<View style={styles.headerTextColumn}>
							<Text style={styles.headerDateText}>{formattedDate}</Text>
							<Text style={styles.headerEnviosText}>{`${selectedIds.length} de ${totalEnvios} envíos`}</Text>
						</View>
						{/* Icono expand more */}
						<MaterialIcons
							name="expand-more"
							size={24}
							color={ColorManager.secondary40}
							style={{ marginLeft: 'auto' }}
							onPress={onExpandMore}
						/>
						{/* Icono add shipment en círculo */}
						<View style={styles.addShipmentCircle}>
							<MaterialCommunityIcons
								name="truck-plus"
								size={18}
								color={ColorManager.secondary20}
								onPress={onTruckPlus}
							/>
						</View>
						{/* Icono tune */}
						<MaterialIcons
							name="tune"
							size={24}
							color={ColorManager.secondary40}
							style={{ marginLeft: 8 }}
							onPress={onTune}
						/>
					</View>
				}
				contentContainerStyle={{ paddingBottom: 24 }}
				renderItem={({ item }) => {
					const checked = selectedIds.includes(item.id);
					return (
						<View style={styles.card}>
							{/* Checkbox */}
							<MaterialIcons
								name={checked ? 'check-box' : 'check-box-outline-blank'}
								size={24}
								color={checked ? ColorManager.custom220Merken : ColorManager.secondary40}
								onPress={() => onSelect(item.id)}
							/>
							{/* Icono playlist add check */}
							<MaterialCommunityIcons name="playlist-check" size={18} color={ColorManager.custom240} style={{ marginLeft: 8 }} />
							{/* Column textos */}
							<View style={styles.cardTextColumn}>
								<Text style={styles.cardLabel}>Envío para</Text>
								<Text style={styles.cardFullName}>{item.fullName}</Text>
							</View>
							{/* Iconos a la derecha */}
							<MaterialIcons
								name="assignment-turned-in"
								size={24}
								color={ColorManager.secondary40}
								style={{ marginLeft: 'auto' }}
								onPress={() => onAssignmentTurnedIn(item.id)}
							/>
							<MaterialIcons
								name="more-vert"
								size={24}
								color={ColorManager.secondary40}
								style={{ marginLeft: 12 }}
								onPress={() => onMoreVert(item.id)}
							/>
						</View>
					);
				}}
				showsVerticalScrollIndicator={false}
			/>
			<View style={styles.bottomContainer}>
				<Button
					text="Ir a carrito"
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
	headerRow: {
		flexDirection: 'row',
		alignItems: 'center',
		width: '100%',
		marginBottom: 12,
		marginTop: 12,
	},
	headerTextColumn: {
		flexDirection: 'column',
		marginLeft: 16,
		justifyContent: 'center',
		flex: 1,
	},
	headerDateText: {
		fontWeight: '600',
		fontSize: 16,
		color: ColorManager.secondary20,
		lineHeight: 21,
		letterSpacing: 0.1,
	},
	headerEnviosText: {
		fontWeight: '400',
		fontSize: 12,
		color: ColorManager.secondary20,
		lineHeight: 14,
		letterSpacing: 0.4,
		marginTop: 2,
	},
	addShipmentCircle: {
		width: 32,
		height: 32,
		borderRadius: 16,
		backgroundColor: 'transparent',
		borderWidth: 1,
		borderColor: ColorManager.secondary40,
		alignItems: 'center',
		justifyContent: 'center',
		marginLeft: 8,
	},
	card: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: ColorManager.secondary100,
		borderColor: ColorManager.secondary80,
		borderWidth: 1,
		borderRadius: 8,
		padding: 12,
		marginBottom: 12,
		width: '100%',
	},
	cardTextColumn: {
		flexDirection: 'column',
		marginLeft: 12,
		flex: 1,
	},
	cardLabel: {
		fontWeight: '400',
		fontSize: 12,
		color: ColorManager.secondary40,
		lineHeight: 18,
		letterSpacing: 0.4,
	},
	cardFullName: {
		fontWeight: '700',
		fontSize: 12,
		color: ColorManager.secondary20,
		lineHeight: 18,
		letterSpacing: 0.1,
		marginTop: 1,
	},
	bottomContainer: {
		paddingHorizontal: 16,
		paddingTop: 16,
		paddingBottom: 16,
		backgroundColor: ColorManager.secondary95,
	},
});

export default SendShippingFlow5Screen;