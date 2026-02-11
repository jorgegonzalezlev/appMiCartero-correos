import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from '@/components/ui/atoms/MerkenInput';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { formatRut } from "@/common/utils/rut";
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ManualNameScreenProps {
    onContinue: () => void;
    onBack: () => void;
    name: string;
    setName: (v: string) => void;
    surname: string;
    setSurname: (v: string) => void;
    docType: 'rut' | 'pasaporte';
    setDocType: (v: 'rut' | 'pasaporte') => void;
    docValue: string;
    setDocValue: (v: string) => void;
    rutActive: boolean;
    setRutActive: (v: boolean) => void;
    rutValid: boolean;
    setRutValid: (v: boolean) => void;
    nameValid: boolean;
    surnameValid: boolean;
}

const ManualNameScreen = ({
    onContinue,
    onBack,
    name,
    setName,
    surname,
    setSurname,
    docType,
    setDocType,
    docValue,
    setDocValue,
    rutActive,
    setRutActive,
    rutValid,
    setRutValid,
    nameValid,
    surnameValid,
}: ManualNameScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <View style={[styles.container, { paddingBottom: insets.bottom }]}>
            <AppBar title="Ingreso manual" onBack={onBack} />

            <ScrollView>
                <View style={styles.content}>
                    <Text style={styles.infoText}>
                        Completa la siguiente información de dirección para realizar el envío al punto de destino. / realizar el retiro del envío.
                    </Text>
                    <TextInput
                        label="Nombre(s)"
                        value={name}
                        onChangeText={setName}
                        style={styles.input} placeholder={"Carla"}
                        leadingIcon={"person"}
                        success={nameValid}
                        trailing={nameValid && <MaterialIcons name="check" size={20} color="#37994C" />}
                    />
                    <TextInput
                        label="Apellido(s)"
                        value={surname}
                        onChangeText={setSurname}
                        style={styles.input}
                        placeholder={"Otárola"}
                        leadingIcon={"person"}
                        success={surnameValid}
                        trailing={surnameValid && <MaterialIcons name="check" size={20} color="#37994C" />}
                    />

                    <View style={styles.radioRow}>
                        <TouchableOpacity style={styles.radioOption} onPress={() => setDocType('rut')}>
                            <MaterialIcons
                                name={docType === 'rut' ? 'radio-button-checked' : 'radio-button-unchecked'}
                                size={20}
                                color={docType === 'rut' ? ColorManager.tertiary40Merken : ColorManager.secondary40}
                            />
                            <Text style={styles.radioLabel}>RUT</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.radioOption} onPress={() => setDocType('pasaporte')}>
                            <MaterialIcons
                                name={docType === 'pasaporte' ? 'radio-button-checked' : 'radio-button-unchecked'}
                                size={20}
                                color={docType === 'pasaporte' ? ColorManager.tertiary40Merken : ColorManager.secondary40}
                            />
                            <Text style={styles.radioLabel}>Pasaporte</Text>
                        </TouchableOpacity>
                    </View>

                    <TextInput
                        label={docType === 'rut' ? 'RUT' : 'Pasaporte'}
                        value={docValue}
                        onChangeText={(text) => {
                            if (docType === 'rut') {
                                setDocValue(formatRut(text));
                            } else {
                                setDocValue(text);
                            }
                        }}
                        style={styles.input}
                        placeholder={docType === 'rut' ? "12.345.678-9" : "A1234567"}
                        leadingIcon={"badge"}
                        success={rutValid}
                        error={!rutValid}
                        trailing={rutValid && <MaterialIcons name="check" size={20} color="#37994C" />}
                    />
                </View>
            </ScrollView>

            <View style={styles.buttonRow}>
                <View style={{ width: '48%' }}>
                    <Button
                        text="Cancelar"
                        onPress={onBack}
                        outlined
                    />
                </View>
                <View style={{ width: '48%' }}>
                    <Button
                        text="Continuar"
                        onPress={onContinue}
                        disabled={!(nameValid && surnameValid && rutValid)}
                    />
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: ColorManager.secondary95,
    },
    content: {
        flex: 1,
        padding: 20,
    },
    infoText: {
        color: ColorManager.secondary40,
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 18,
        letterSpacing: 0.4,
        marginBottom: 24,
    },
    input: {
        marginBottom: 16,
    },
    radioRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        marginHorizontal: 16,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 24,
    },
    radioLabel: {
        color: ColorManager.secondary40,
        fontWeight: '400',
        fontSize: 14,
        marginLeft: 6,
    },
    buttonRow: {
        flexDirection: 'row',
        width: '100%',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 16,
        backgroundColor: ColorManager.secondary95,
        justifyContent: 'space-between',
    },
    button: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginHorizontal: 4,
    },
    outlinedButton: {
        borderWidth: 1,
        borderColor: ColorManager.secondary40,
        backgroundColor: 'transparent',
    },
    filledButton: {
        backgroundColor: ColorManager.secondary40,
    },
    buttonText: {
        fontWeight: '600',
        fontSize: 16,
    },
    outlinedButtonText: {
        color: ColorManager.secondary40,
    },
    filledButtonText: {
        color: ColorManager.secondary100,
    },
});

export default ManualNameScreen;