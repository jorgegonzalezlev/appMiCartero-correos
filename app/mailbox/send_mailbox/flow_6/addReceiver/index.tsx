import { formatRut } from '@/common/utils/rut';
import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from '@/components/ui/atoms/MerkenInput';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface EditAddressProps {
    onBack: () => void;
    onContinue: () => void;
    name: string;
    setName: (text: string) => void;
    surname: string;
    setSurname: (text: string) => void;
    rutUser: string;
    setRutUser: (text: string) => void;
    email: string;
    setEmail: (text: string) => void;
    saveInAddresses: boolean;
    setSaveInAddresses: (value: boolean | ((prev: boolean) => boolean)) => void;
    rutSuccess: boolean;
    rutError: boolean;
    isFormValid: boolean;
}

const Flow6EditAddress: React.FC<EditAddressProps> = ({
    onBack,
    onContinue,
    name,
    setName,
    surname,
    setSurname,
    rutUser,
    setRutUser,
    email,
    setEmail,
    saveInAddresses,
    setSaveInAddresses,
    rutSuccess,
    rutError,
    isFormValid,
}) => {
    return (
        <View style={styles.container}>
            <AppBar title="Dirección de destino" onBack={onBack} />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.descriptionText}>
                    Completa la siguiente información de dirección para realizar el envío al punto de destino. / realizar el retiro del envío.
                </Text>

                <View style={styles.card}>
                    <View style={styles.inputWrapper}>
                        <TextInput
                            label="Nombre(s)"
                            placeholder="Ej: Carmen"
                            value={name}
                            onChangeText={setName}
                            leadingIcon="person"
                            success={name.length > 0}
                        />
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label="Apellido(s)"
                            placeholder="Ej: Perez"
                            value={surname}
                            onChangeText={setSurname}
                            leadingIcon="person"
                            success={surname.length > 0}
                        />
                    </View>

                    {/* Opciones RUT / PASAPORTE NO BORRAR ESTO, GUARDAR CODIGO */}

                    {/* <View style={styles.documentTypeContainer}>
                        <View style={styles.documentTypeButtons}>
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => setDocumentType('RUT')}
                                style={styles.documentTypeOption}
                            >
                                <View style={[styles.radioOuter, documentType === 'RUT' && styles.radioOuterChecked]}>
                                    {documentType === 'RUT' && <View style={styles.radioInner} />}
                                </View>
                                <Text style={[styles.documentTypeText, documentType === 'RUT' && styles.documentTypeTextChecked]}>RUT</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={() => setDocumentType('PASSPORT')}
                                style={styles.documentTypeOption}
                            >
                                <View style={[styles.radioOuter, documentType === 'PASSPORT' && styles.radioOuterChecked]}>
                                    {documentType === 'PASSPORT' && <View style={styles.radioInner} />}
                                </View>
                                <Text style={[styles.documentTypeText, documentType === 'PASSPORT' && styles.documentTypeTextChecked]}>Pasaporte</Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label={documentType === 'RUT' ? 'RUT' : 'Pasaporte'}
                            placeholder={documentType === 'RUT' ? 'Ej: 1.000.000-0' : 'Ej: AB1234567'}
                            value={postalCodeCommune}
                            onChangeText={setPostalCodeCommune}
                            leadingIcon="badge"
                            success={postalCodeCommune.length > 0}
                        />
                    </View>
 */}

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label={'RUT'}
                            placeholder={'Ej: 1.000.000-0'}
                            value={rutUser}
                            onChangeText={(v) => {
                                const formatted = formatRut(v);
                                setRutUser(formatted);
                            }}
                            leadingIcon="badge"
                            success={rutSuccess}
                            error={rutError}
                            helperText={rutError ? 'RUT inválido' : ''}
                        />
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label="Agregar correo electronico"
                            placeholder="Ej: correo@ejemplo.com"
                            value={email}
                            onChangeText={setEmail}
                            leadingIcon="mail-outline"
                            success={email.length > 0}
                        />
                    </View>

                    <View style={styles.saveRowWrapper}>
                        <TouchableOpacity
                            activeOpacity={0.8}
                            style={styles.saveRow}
                            onPress={() => setSaveInAddresses(prev => !prev)}
                        >
                            <View style={[styles.checkbox, saveInAddresses && styles.checkboxChecked]} />
                            <View style={styles.saveTextsContainer}>
                                <Text style={styles.saveTitle}>Guardar en Mis Contactos</Text>
                                <Text style={styles.saveSubtitle}>Ahora estará en tu lista de contactos</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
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
    descriptionText: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        letterSpacing: 0.4,
        color: ColorManager.secondary40,
    },
    card: {
        marginTop: 16,
        marginBottom: 32,
        backgroundColor: ColorManager.secondary100,
        borderRadius: 8,
        padding: 16,
    },
    documentTypeContainer: {
        marginTop: 16,
        marginBottom: 16,
    },
    documentTypeLabel: {
        fontSize: 12,
        fontWeight: '400',
        color: ColorManager.secondary40,
        marginBottom: 8,
    },
    documentTypeButtons: {
        left: 16,
        flexDirection: 'row',
        alignItems: 'center',
    },
    documentTypeOption: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 24,
    },
    radioOuter: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: ColorManager.secondary40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    radioOuterChecked: {
        borderColor: ColorManager.tertiary40Merken,
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: ColorManager.tertiary40Merken,
    },
    documentTypeText: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
    },
    documentTypeTextChecked: {
        color: ColorManager.tertiary40Merken,
        fontWeight: '600',
    },
    inputWrapper: {
        marginBottom: 16,
    },
    saveRowWrapper: {
        marginTop: 40,
        marginBottom: 40,
    },
    saveRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        width: 22,
        height: 22,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: ColorManager.secondary40,
        marginRight: 12,
    },
    checkboxChecked: {
        backgroundColor: ColorManager.secondary40,
    },
    saveTextsContainer: {
        flexDirection: 'column',
        flex: 1,
    },
    saveTitle: {
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.15,
        paddingBottom: 2,
        color: ColorManager.secondary40,
    },
    saveSubtitle: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
        marginTop: 2,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default Flow6EditAddress;
