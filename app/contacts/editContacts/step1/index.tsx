import AppBar from "@/components/ui/molecules/appbar";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from "expo-router";
import React from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { validateRut, formatRut } from '@/common/utils/rut';


interface EditContactsStep1ScreenProps {
    alias: string;
    setAlias: (text: string) => void;
    name: string;
    setName: (text: string) => void;
    lastName: string;
    setLastName: (text: string) => void;
    document: string;
    setDocument: (text: string) => void;
    documentLocked?: boolean;
    phone: string;
    setPhone: (text: string) => void;
    email: string;
    setEmail: (text: string) => void;
    aliasError: boolean;
    aliasSuccess: boolean;
    nameError: boolean;
    nameSuccess: boolean;
    lastNameError: boolean;
    lastNameSuccess: boolean;
    documentError: boolean;
    documentSuccess: boolean;
    phoneError: boolean;
    phoneSuccess: boolean;
    emailError: boolean;
    emailSuccess: boolean;
    handleContinue: () => void;
}

const EditContactsStep1Screen = ({
    alias,
    setAlias,
    name,
    setName,
    lastName,
    setLastName,
    document,
    setDocument,
    documentLocked,
    phone,
    setPhone,
    email,
    setEmail,
    aliasError,
    aliasSuccess,
    nameError,
    nameSuccess,
    lastNameError,
    lastNameSuccess,
    documentError,
    documentSuccess,
    phoneError,
    phoneSuccess,
    emailError,
    emailSuccess,
    handleContinue,
}: EditContactsStep1ScreenProps) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    };

    const isFormValid = () => {
        return (
            aliasSuccess &&
            nameSuccess &&
            lastNameSuccess &&
            documentSuccess &&
            document.length > 0 &&
            phoneSuccess &&
            emailSuccess &&
            email.length > 5
        );
    };

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <View style={[styles.container, { paddingBottom: insets.bottom }]}>
                <AppBar title="Editar contacto" onBack={navigation.goBack} />
                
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
                                label="Alias de contacto *"
                                placeholder="Ingresa el alias del contacto"
                                success={aliasSuccess}
                                error={aliasError}
                                helperText={aliasError ? 'Debe contener más de 2 caracteres' : undefined}
                                trailing={aliasSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Nombre */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={name}
                                onChangeText={(text) => setName(text.replace(/[0-9]/g, ''))}
                                label="Nombre *"
                                placeholder="Ingresa el nombre del contacto"
                                success={nameSuccess}
                                error={nameError}
                                helperText={nameError ? 'Debe contener más de 2 caracteres' : undefined}
                                trailing={nameSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Apellido */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={lastName}
                                onChangeText={(text) => setLastName(text.replace(/[0-9]/g, ''))}
                                label="Apellido *"
                                placeholder="Ingresa el apellido del contacto"
                                success={lastNameSuccess}
                                error={lastNameError}
                                helperText={lastNameError ? 'Debe contener más de 2 caracteres' : undefined}
                                trailing={lastNameSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Documento (RUT) */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={document}
                                onChangeText={(v) => {
                                    const formatted = formatRut(v);
                                    setDocument(formatted);
                                }}
                                label="N° de identificación (RUT) *"
                                placeholder="Ej: 11.111.111-1"
                                disabled={documentLocked}
                                success={documentSuccess && document.length > 0}
                                error={documentError}
                                helperText={documentError ? 'Debe ingresar un número de documento válido' : undefined}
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
                                success={phoneSuccess}
                                error={phoneError}
                                helperText={phoneError ? 'Debe ingresar un número telefónico válido' : undefined}
                                trailing={phoneSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Email */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={email}
                                onChangeText={setEmail}
                                label="Email *"
                                placeholder="Ingresa el email del contacto"
                                success={emailSuccess}
                                error={emailError}
                                helperText={emailError ? 'El email ingresado no es válido' : undefined}
                                trailing={emailSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>
                    </View>
                </ScrollView>

                {/* Botón fijo en la parte inferior */}
                <View style={[styles.bottomBar, { paddingBottom: insets.bottom }]}>
                    <Button 
                        text="Confirmar" 
                        onPress={handleContinue}
                        disabled={!isFormValid()}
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
        marginTop: 24,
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
        fontSize: 16,
        fontWeight: '400',
        color: '#676767',
        fontFamily: 'Roboto_400Regular',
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
});

export default EditContactsStep1Screen;