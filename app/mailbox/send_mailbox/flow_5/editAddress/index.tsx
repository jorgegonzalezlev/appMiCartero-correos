import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from '@/components/ui/atoms/MerkenInput';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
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
    commune: string;
    setCommune: (text: string) => void;
    streetNumber: string;
    setStreetNumber: (text: string) => void;
    postalCodeCommune: string;
    setPostalCodeCommune: (text: string) => void;
    additionalInfo: string;
    setAdditionalInfo: (text: string) => void;
    saveInAddresses: boolean;
    setSaveInAddresses: (updater: (prev: boolean) => boolean) => void;
    communeSuccess: boolean;
    streetNumberSuccess: boolean;
    postalCodeCommuneSuccess: boolean;
    additionalInfoSuccess: boolean;
    isFormValid: boolean;
}

const Flow5EditAddress: React.FC<EditAddressProps> = ({
    onBack,
    onContinue,
    commune,
    setCommune,
    streetNumber,
    setStreetNumber,
    postalCodeCommune,
    setPostalCodeCommune,
    additionalInfo,
    setAdditionalInfo,
    saveInAddresses,
    setSaveInAddresses,
    communeSuccess,
    streetNumberSuccess,
    postalCodeCommuneSuccess,
    additionalInfoSuccess,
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
                            label="Ingrese y seleccione comuna"
                            placeholder="Ej: Comuna"
                            value={commune}
                            onChangeText={setCommune}
                            leadingIcon="map"
                            success={communeSuccess}
                            trailing={communeSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                        />
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label="Ingrese calle y número"
                            placeholder="Ej: Calle 123"
                            value={streetNumber}
                            onChangeText={setStreetNumber}
                            leadingIcon="directions"
                            success={streetNumberSuccess}
                            trailing={streetNumberSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                        />
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label="Código postal / comuna"
                            placeholder="Ej: 000000"
                            value={postalCodeCommune}
                            onChangeText={setPostalCodeCommune}
                            leadingIcon="markunread-mailbox"
                            success={postalCodeCommuneSuccess}
                            trailing={postalCodeCommuneSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                        />
                    </View>

                    <View style={styles.inputWrapper}>
                        <TextInput
                            label="Información adicional"
                            placeholder="Ej: Casa verde, portón negro"
                            value={additionalInfo}
                            onChangeText={setAdditionalInfo}
                            leadingIcon="mail"
                            success={additionalInfoSuccess}
                            trailing={additionalInfoSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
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
                                <Text style={styles.saveTitle}>Guardar en Mis Direcciones</Text>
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

export default Flow5EditAddress;
