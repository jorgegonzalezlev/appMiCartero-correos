import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import AppBar from '@/components/ui/molecules/appbar';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import {useSafeAreaInsets} from "react-native-safe-area-context";

interface Flow7Props {
    onContinue: () => void;
    onBack: () => void;
    step: number;
    detalle: string;
    setDetalle: (text: string) => void;
    valor: string;
    setValor: (text: string) => void;
    numeroBoleta: string;
    setNumeroBoleta: (text: string) => void;
    isChecked: boolean;
    onCheckboxToggle: () => void;
    isDetalleValid: boolean;
    isValorValid: boolean;
    shouldShowNumeroBoleta: boolean;
    isNumeroBoletaValid: boolean;
    canContinue: boolean;
}

const Flow7: React.FC<Flow7Props> = ({
    onContinue,
    onBack,
    step,
    detalle,
    setDetalle,
    valor,
    setValor,
    numeroBoleta,
    setNumeroBoleta,
    isChecked,
    onCheckboxToggle,
    isDetalleValid,
    isValorValid,
    shouldShowNumeroBoleta,
    isNumeroBoletaValid,
    canContinue,
}) => {
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar title="Información del envío" onBack={onBack} />
            
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.stepperContainer}>
                    <SteperRecovery 
                        activeStep={step} 
                        labels={["", "", "", "", ""]} 
                        icons={["person", "place", "inbox", "info", "checklist"]} 
                    />
                </View>
                
                {/* Container principal */}
                <View style={styles.formContainer}>
                    {/* TextInput Detalle del envío */}
                    <TextInput
                        label="Detalle del envío *"
                        placeholder="Describe tu envío"
                        value={detalle}
                        onChangeText={setDetalle}
                        onlyAlphanumericWithSpaces
                        maxLength={75}
                        showCharCounter
                        success={isDetalleValid}
                    />

                    {/* Texto explicativo */}
                    <Text style={styles.explanationText}>
                        Si tu envío es de un valor superior a $50.000 puedes incorporar el n° de boleta del producto.
                    </Text>

                    {/* InfoSnackbarAlert */}
                    <InfoSnackbarAlert
                        text="Si el valor declarado es superior a $50.000 debe agregar el número de boleta para la devolución con el precio declarado."
                    />

                    {/* TextInput Valor */}
                    <View style={styles.inputWithMargin}>
                        <TextInput
                            label="Valor"
                            placeholder="Ingresa el valor"
                            value={valor}
                            onChangeText={setValor}
                            onlyNumeric
                            keyboardType="numeric"
                            success={isValorValid}
                        />
                    </View>

                    {/* TextInput N° de boleta */}
                    {shouldShowNumeroBoleta && (
                        <View style={styles.inputWithMargin}>
                            <TextInput
                                label="N° de boleta"
                                placeholder="Número de boleta"
                                value={numeroBoleta}
                                onChangeText={setNumeroBoleta}
                                onlyAlphanumeric
                                success={isNumeroBoletaValid}
                            />
                        </View>
                    )}

                    {/* Container interno para mercancías peligrosas */}
                    <View style={styles.dangerousGoodsInnerContainer}>
                        {/* Container información mercancías peligrosas */}
                        <View style={styles.warningContainer}>
                            <MaterialIcons 
                                name="warning-amber" 
                                size={18} 
                                color={ColorManager.tertiary40Merken} 
                            />
                            <Text style={styles.warningText}>
                                Información de mercancías peligrosas
                            </Text>
                        </View>

                        {/* Container declaración mercancía peligrosa */}
                        <View style={styles.declarationContainer}>
                            <MaterialIcons 
                                name="dangerous" 
                                size={18} 
                                color={ColorManager.primary20} 
                            />
                            <Text style={styles.declarationText}>
                                Declaro NO enviar mercancía peligrosa.
                            </Text>
                            <TouchableOpacity 
                                onPress={onCheckboxToggle}
                                style={styles.checkboxContainer}
                            >
                                <MaterialIcons 
                                    name={isChecked ? "check-box" : "check-box-outline-blank"} 
                                    size={24} 
                                    color={isChecked ? ColorManager.green220Merken : ColorManager.secondary40} 
                                />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={!canContinue}
                />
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
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    stepperContainer: {
        marginBottom: 32,
    },
    formContainer: {
        backgroundColor: ColorManager.secondary100,
        borderColor: ColorManager.secondary80,
        borderWidth: 1,
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
    },
    explanationText: {
        color: ColorManager.secondary40,
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 21,
        letterSpacing: 0.25,
        marginVertical: 16,
    },
    inputWithMargin: {
        marginBottom: 16,
    },
    dangerousGoodsInnerContainer: {
        backgroundColor: ColorManager.secondary100,
        borderColor: ColorManager.secondary80,
        borderWidth: 1,
        borderRadius: 8,
        padding: 16,
        marginTop: 22,
    },
    warningContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    warningText: {
        color: ColorManager.tertiary40Merken,
        fontSize: 14,
        fontWeight: '500',
        letterSpacing: 0.5,
        marginLeft: 4,
    },
    declarationContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: ColorManager.secondary100,
        borderColor: ColorManager.secondary80,
        borderWidth: 1,
        borderRadius: 8,
        padding: 16,
        marginTop: 22,
    },
    declarationText: {
        color: ColorManager.secondary20,
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 21,
        letterSpacing: 0.1,
        marginLeft: 16,
        flex: 1,
    },
    checkboxContainer: {
        marginLeft: 8,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default Flow7;