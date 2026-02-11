
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import StepIndicator from "react-native-step-indicator";

// Renderiza los labels manualmente debajo del StepIndicator
const LabelsManual = ({ labels, activeStep, onStepPress }: { labels: string[]; activeStep: number; onStepPress?: (stepIndex: number) => void }) => (
	<View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8 }}>
		{labels.map((label, idx) => {
			let color = '#676767';
			if (idx < activeStep) color = '#37994C';
			else if (idx === activeStep) color = '#0033A0';
			
			const canNavigate = onStepPress && idx < activeStep; // Solo navegar a pasos completados
			
			return (
				<View key={idx} style={{ flex: 1, alignItems: 'center' }}>
					{canNavigate ? (
						<TouchableOpacity onPress={() => onStepPress(idx)} activeOpacity={0.7}>
							<Text style={{ fontSize: 13, color, textDecorationLine: 'underline' }}>{label}</Text>
						</TouchableOpacity>
					) : (
						<Text style={{ fontSize: 13, color }}>{label}</Text>
					)}
				</View>
			);
		})}
	</View>
);

interface SteperRecoveryProps {
	activeStep?: number;
	labels: string[];
	icons?: string[];
	onStepPress?: (stepIndex: number) => void; // Función opcional para manejar la navegación
}

const customStyles = {
	stepIndicatorSize: 36,
	currentStepIndicatorSize: 36,
	separatorStrokeWidth: 2,
	currentStepStrokeWidth: 0, // sin borde oscuro
	stepStrokeCurrentColor: 'transparent', // sin borde oscuro
	stepStrokeWidth: 0, // sin borde oscuro
	stepStrokeFinishedColor: 'transparent', // sin borde oscuro
	stepStrokeUnFinishedColor: 'transparent', // sin borde oscuro
	separatorFinishedColor: '#37994C',
	separatorUnFinishedColor: '#E5E5E5',
	stepIndicatorFinishedColor: '#E6F6E7', // círculo completado
	stepIndicatorUnFinishedColor: '#eae8e8ff',
	stepIndicatorCurrentColor: '#E7EAF8', // círculo activo
	stepIndicatorLabelFontSize: 0,
	currentStepIndicatorLabelFontSize: 0,
	labelColor: '#676767',
	labelSize: 13,
	currentStepLabelColor: '#0033A0',
	labelFinishedColor: '#37994C', // texto completado
};

const defaultIcons = [
	"mail-outline",
	"lock-outline",
	"check-circle-outline",
];

const SteperRecovery: React.FC<SteperRecoveryProps> = ({ activeStep = 0, labels, icons, onStepPress }) => {
	const iconNames = icons && icons.length === labels.length ? icons : defaultIcons.slice(0, labels.length);

	const renderStepIndicator = (params: any) => {
		const { position, stepStatus } = params;
		const canNavigate = onStepPress && position < activeStep; // Solo navegar a pasos completados
		
		if (stepStatus === 'finished') {
			const iconComponent = (
				<MaterialIcons
					name="check"
					size={18}
					color="#37994C"
				/>
			);
			

			if (canNavigate) {
				return (
					<TouchableOpacity 
						onPress={() => {
							onStepPress(position);
						}} 
						activeOpacity={0.7}
					>
						{iconComponent}
					</TouchableOpacity>
				);
			}
			return iconComponent;
		}
		
		const isActive = stepStatus === 'current';
		const color = isActive ? '#0033A0' : '#676767';
		const iconComponent = (
			<MaterialIcons
				name={iconNames[position] as any}
				size={18}
				color={color}
			/>
		);
		
		if (canNavigate) {
			return (
				<TouchableOpacity 
					onPress={() => {
						onStepPress(position);
					}} 
					activeOpacity={0.7}
				>
					{iconComponent}
				</TouchableOpacity>
			);
		}
		return iconComponent;
	};

		return (
			<>
				<StepIndicator
					customStyles={{ ...customStyles, labelSize: 0 }}
					currentPosition={activeStep}
					labels={[]}
					renderStepIndicator={renderStepIndicator}
					stepCount={labels.length}
				/>
				<LabelsManual labels={labels} activeStep={activeStep} onStepPress={onStepPress} />
			</>
		);
};

// Ejemplo de uso
// <SteperRecovery
//   activeStep={1}
//   labels={["Correo", "Contraseña", "Confirmación"]}
//   icons={["mail-outline", "lock-outline", "check-circle-outline"]}
// />

export default SteperRecovery;