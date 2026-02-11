import { MailboxSendSobre } from '@/assets/svg/mailbox_send_sobre';
import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import AppBar from '@/components/ui/molecules/appbar';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import {useSafeAreaInsets} from "react-native-safe-area-context";

interface Flow4Props {
    onContinue: () => void;
    onBack: () => void;
    step: number;
    nombre: string;
    setNombre: (text: string) => void;
    correo: string;
    setCorreo: (text: string) => void;
    telefono: string;
    setTelefono: (text: string) => void;
    nombreSuccess: boolean;
    correoSuccess: boolean;
    telefonoSuccess: boolean;
    isFormValid: boolean;
    nombreDisabled: boolean;
    correoDisabled: boolean;
    telefonoDisabled: boolean;
}

const Flow4: React.FC<Flow4Props> = ({
    onContinue,
    onBack,
    step,
    nombre,
    setNombre,
    correo,
    setCorreo,
    telefono,
    setTelefono,
    nombreSuccess,
    correoSuccess,
    telefonoSuccess,
    isFormValid,
    nombreDisabled,
    correoDisabled,
    telefonoDisabled,
}) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            <AppBar title="Información de remitente" onBack={onBack} />
            
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.stepperContainer}>
                    <SteperRecovery 
                        activeStep={step} 
                        labels={["", "", "", "", ""]} 
                        icons={["person", "place", "inbox", "info", "checklist"]} 
                    />
                </View>
                
                {/* Container con información de bolsa */}
                <View style={styles.bagInfoContainer}>
                    <MailboxSendSobre width={40} height={40} />
                    <View style={styles.bagTextContainer}>
                        <Text style={styles.bagTitle}>BOLSA M</Text>
                        <Text style={styles.bagSubtitle}>(Hasta 3kg)</Text>
                    </View>
                </View>

                {/* Contenedor de información del remitente */}
                <View style={styles.formContainer}>
                    {/* Inputs */}
                    <View style={styles.inputsContainer}>
                        <TextInput
                            label="Nombre(s)"
                            placeholder="Ingresa tu nombre"
                            value={nombre}
                            onChangeText={setNombre}
                            leadingIcon="account"
                            success={nombreSuccess}
                            trailing={nombreSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            disabled={nombreDisabled}
                            style={styles.inputMargin}
                        />
                        
                        <TextInput
                            label="Correo electrónico"
                            placeholder="ejemplo@correo.com"
                            value={correo}
                            onChangeText={setCorreo}
                            leadingIcon={"mail"}
                            success={correoSuccess}
                            trailing={correoSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            disabled={correoDisabled}
                            style={styles.inputMargin}
                        />
                        
                        <TextInput
                            label="Teléfono"
                            placeholder="+56 9 XXXX XXXX"
                            value={telefono}
                            onChangeText={setTelefono}
                            leadingIcon={"phone"}
                            success={telefonoSuccess}
                            trailing={telefonoSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            disabled={telefonoDisabled}
                            style={styles.inputMargin}
                        />
                    </View>

                    <InfoSnackbarAlert
                        icon='info-outline'
                        text="Utilizaremos este número para comunicarnos contigo ante cualquier incidencia en la entrega o devolución."
                        backgroundColor={ColorManager.lightBlueTone95}
                        textColor={ColorManager.tertiary10Merken}
                        iconColor={ColorManager.tertiary10Merken}
                    />
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    text="Continuar"
                    onPress={onContinue}
                    disabled={!isFormValid}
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
    bagInfoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: ColorManager.secondary100,
        borderColor: ColorManager.secondary80,
        borderWidth: 1,
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
    },
    bagTextContainer: {
        marginLeft: 8,
        flex: 1,
    },
    bagTitle: {
        color: ColorManager.primary40,
        fontWeight: '600',
        fontSize: 14,
        lineHeight: 21,
        letterSpacing: 0.1,
    },
    formContainer: {
        backgroundColor: ColorManager.secondary100,
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
    },
    bagSubtitle: {
        color: ColorManager.secondary40,
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 18,
        letterSpacing: 0.4,
    },
    inputsContainer: {
        marginBottom: 16,
    },
    inputMargin: {
        marginBottom: 16,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default Flow4;