import AppBar from "@/components/ui/molecules/appbar";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from "expo-router";
import React from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { formatRut } from "@/common/utils/rut";

interface AddContactsScreenProps {
    alias: string;
    setAlias: (text: string) => void;
    name: string;
    setName: (text: string) => void;
    lastName: string;
    setLastName: (text: string) => void;
    document: string;
    setDocument: (text: string) => void;
    phone: string;
    setPhone: (text: string) => void;
    email: string;
    setEmail: (text: string) => void;
    emailError: boolean;
    emailSuccess: boolean;
    documentError: boolean;
    documentSuccess: boolean;
    phoneError: boolean;
    phoneSuccess: boolean;
    handleContinue: () => void;
}

const AddContactsScreen = ({
    alias,
    setAlias,
    name,
    setName,
    lastName,
    setLastName,
    document,
    setDocument,
    phone,
    setPhone,
    email,
    setEmail,
    emailError,
    emailSuccess,
    documentError,
    documentSuccess,
    phoneError,
    phoneSuccess,
    handleContinue,
}: AddContactsScreenProps) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    };

    // Habilitación progresiva de campos obligatorios (*):
    const hasAlias = alias.length >= 3;
    const canName = hasAlias; // Nombre se habilita cuando Alias tiene valor
    const hasName = name.length >= 3;
    const canLastName = canName && hasName; // Apellido se habilita cuando Nombre tiene valor
    const hasLastName = lastName.length >= 3;
    const canDocument = canLastName && hasLastName; // Documento se habilita tras Apellido
    const hasDocument = documentSuccess;
    const canPhone = canDocument && hasDocument; // Teléfono tras documento
    const hasPhone = phoneSuccess;
    const canEmail = canPhone && hasPhone; // Email tras teléfono

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={[styles.container, { paddingBottom: insets.bottom }]}>
                <AppBar title="Agregar contacto" onBack={navigation.goBack} />
                
                <ScrollView 
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.content}>
                        {/* Paso 1 de 3 */}
                        <Text style={styles.stepText}>PASO 1 DE 3</Text>
                        
                        {/* Título */}
                        <Text style={styles.title}>Datos del contacto</Text>
                        
                        {/* Campos obligatorios */}
                        <Text style={styles.requiredText}>(*) Campos obligatorios</Text>

                        {/* Input Alias */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={alias}
                                onChangeText={setAlias}
                                label="Alias del contacto *"
                                placeholder="Ej: Casa, Oficina"
                                success={alias.length >= 3}
                                trailing={alias.length >= 3 && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Nombre */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={name}
                                onChangeText={(text) => setName(text.replace(/[0-9]/g, ''))}
                                label="Nombre *"
                                placeholder="Ingresa el nombre"
                                disabled={!canName}
                                success={name.length >= 3}
                                trailing={name.length >= 3 && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Apellido */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={lastName}
                                onChangeText={(text) => setLastName(text.replace(/[0-9]/g, ''))}
                                label="Apellido *"
                                placeholder="Ingresa el apellido"
                                disabled={!canLastName}
                                success={lastName.length >= 3}
                                trailing={lastName.length >= 3 && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Documento (RUT) */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={document}
                                onChangeText={(v) => {
                                    setDocument(formatRut(v));
                                }}
                                label="RUT *"
                                placeholder="12.345.678-9"
                                disabled={!canDocument}
                                success={documentSuccess && document.length > 0}
                                error={documentError}
                                helperText={documentError ? 'RUT inválido' : undefined}
                                trailing={documentSuccess && document.length > 0 && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Teléfono */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={phone}
                                onChangeText={setPhone}
                                label="Teléfono *"
                                placeholder="+56 9 XXXX XXXX"
                                leadingIcon="phone"
                                disabled={!canPhone}
                                success={phoneSuccess}
                                error={phoneError}
                                helperText={phoneError ? 'Debe ingresar un número telefónico válido' : undefined}
                                trailing={phoneSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Email */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                success={emailSuccess && email.length > 5}
                                error={emailError}
                                value={email}
                                onChangeText={setEmail}
                                label="Correo electrónico *"
                                placeholder="correo@ejemplo.cl"
                                leadingIcon="mail"
                                trailing={emailSuccess && email.length > 5 && <MaterialIcons name="check" size={20} color="#37994C" />}
                                disabled={!canEmail}
                                helperText={emailError ? 'El correo electrónico ingresado no es válido' : undefined}
                            />
                        </View>
                    </View>
                </ScrollView>

                {/* Botón fijo en la parte inferior */}
                <View style={[styles.bottomBar, { paddingBottom: insets.bottom }]}>
                    <Button 
                        text="Continuar" 
                        onPress={handleContinue}
                        disabled={alias.length < 3 || name.length < 3 || lastName.length < 3 || !documentSuccess || !phoneSuccess || !emailSuccess}
                    />
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#fff' 
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 20,
    },
    content: { 
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    stepText: {
        fontSize: 12,
        letterSpacing: 0.5,
        fontWeight: '500',
        color: '#676767',
        fontFamily: 'Roboto_500Medium',
    },
    title: { 
        fontSize: 16,
        fontWeight: '700',
        marginTop: 8,
        color: '#000',
        fontFamily: 'Roboto_700Bold',
    },
    requiredText: {
        fontSize: 12,
        letterSpacing: 0.4,
        fontWeight: '400',
        color: '#676767',
        marginTop: 8,
        fontFamily: 'Roboto_400Regular',
    },
    inputContainer: {
        marginTop: 24,
    },
    documentTypeContainer: {
        marginTop: 32,
    },
    documentTypeLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#000',
        marginBottom: 12,
        fontFamily: 'Roboto_500Medium',
    },
    documentTypeButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    documentTypeButton: {
        flex: 1,
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    documentTypeButtonActive: {
        borderColor: '#0033A0',
        backgroundColor: '#E8F0FF',
    },
    documentTypeButtonText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#676767',
        fontFamily: 'Roboto_500Medium',
    },
    documentTypeButtonTextActive: {
        color: '#0033A0',
    },
    bottomBar: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 16,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    disabledButton: {
        backgroundColor: '#F5F5F5',
        borderColor: '#E0E0E0',
    },
    disabledButtonText: {
        color: '#BDBDBD',
    },
});

export default AddContactsScreen;