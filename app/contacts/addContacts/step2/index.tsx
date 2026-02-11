import AppBar from "@/components/ui/molecules/appbar";
import { useNavigation } from "expo-router";
import React from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { AutocompleteInput } from "@/components/ui/molecules/AutoComplete";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {MaterialIcons} from "@expo/vector-icons";

interface AddContactsStep2ScreenProps {
    commune: string;
    setCommune: (text: string) => void;
    street: string;
    setStreet: (text: string) => void;
    streetNumber: string;
    setStreetNumber: (text: string) => void;
    houseApartment: string;
    setHouseApartment: (text: string) => void;
    reference: string;
    setReference: (text: string) => void;
    postalCode: string | undefined;
    communeSuccess: boolean;
    streetSuccess: boolean;
    streetNumberSuccess: boolean;
    houseApartmentSuccess: boolean;
    referenceSuccess: boolean;
    communeList: any[];
    streetList: any[];
    showCommuneList: boolean;
    showStreetList: boolean;
    setShowCommuneList: (show: boolean) => void;
    setShowStreetList: (show: boolean) => void;
    handleCommuneSelect: (commune: string) => void;
    handleStreetSelect: (street: string) => void;
    handleContinue: () => void;
}

const AddContactsStep2Screen = ({
    commune,
    setCommune,
    street,
    setStreet,
    streetNumber,
    setStreetNumber,
    houseApartment,
    setHouseApartment,
    reference,
    setReference,
    postalCode,
    communeSuccess,
    streetSuccess,
    streetNumberSuccess,
    houseApartmentSuccess,
    referenceSuccess,
    communeList,
    streetList,
    setShowCommuneList,
    setShowStreetList,
    handleCommuneSelect,
    handleStreetSelect,
    handleContinue,
}: AddContactsStep2ScreenProps) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();

    const dismissKeyboard = () => {
        Keyboard.dismiss();
        setShowCommuneList(false);
        setShowStreetList(false);
    };

    // Las listas ahora se muestran mediante AutocompleteInput; no se requiere render manual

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
                        {/* Paso 2 de 3 */}
                        <Text style={styles.stepText}>PASO 2 DE 3</Text>
                        
                        {/* Título */}
                        <Text style={styles.title}>Datos del contacto</Text>
                        
                        {/* Campos obligatorios */}
                        <Text style={styles.requiredText}>(*) Campos obligatorios</Text>

                        {/* Input Comuna (Autocomplete) */}
                        <View style={styles.inputContainer}>
                            <AutocompleteInput
                                data={communeList}
                                label="Comuna *"
                                placeholder="Ej: Antofagasta"
                                value={commune}
                                onChangeText={setCommune}
                                onItemSelect={(item: any) => handleCommuneSelect(item?.nombre ?? String(item))}
                                success={communeSuccess}
                                minChars={3}
                                keepOpenOnSelect={false}
                                leadingIcon={"search"}
                            />
                        </View>

                        {/* Input Calle (Autocomplete) */}
                        <View style={styles.inputContainer}>
                            <AutocompleteInput
                                data={streetList}
                                label="Calle *"
                                placeholder="Ej: Avenida Los Leones"
                                value={street}
                                onChangeText={setStreet}
                                onItemSelect={(item: any) => handleStreetSelect(item?.direccion ?? String(item))}
                                success={streetSuccess}
                                disabled={!communeSuccess}
                                minChars={3}
                                keepOpenOnSelect={false}
                                leadingIcon={"map"}
                            />
                        </View>

                        {/* Input Número de calle */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={streetNumber}
                                onChangeText={setStreetNumber}
                                label="Número de calle *"
                                placeholder="Ej: 101"
                                success={streetNumberSuccess}
                                disabled={!streetSuccess}
                                trailing={streetNumberSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Casa/Dpto */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={houseApartment}
                                onChangeText={setHouseApartment}
                                label="Casa / Dpto"
                                placeholder="Ej: Dpto 401"
                                success={houseApartmentSuccess}
                                disabled={!streetNumberSuccess}
                                trailing={houseApartmentSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Input Referencia */}
                        <View style={styles.inputContainer}>
                            <TextInput
                                value={reference}
                                onChangeText={setReference}
                                label="Referencia"
                                placeholder="Ej: Edificio Mundo"
                                success={referenceSuccess}
                                disabled={!streetNumberSuccess}
                                trailing={referenceSuccess && <MaterialIcons name="check" size={20} color="#37994C" />}
                            />
                        </View>

                        {/* Código postal */}
                        {postalCode && (
                            <View style={styles.postalCodeCard}>
                                <Text style={styles.postalCodeText}>
                                    El código postal es <Text style={styles.postalCodeBold}>{postalCode}</Text>
                                </Text>
                            </View>
                        )}
                    </View>
                </ScrollView>

                {/* Botón fijo en la parte inferior */}
                <View style={[styles.bottomBar, { paddingBottom: insets.bottom }]}>
                    <Button 
                        text="Continuar" 
                        onPress={handleContinue}
                        disabled={!streetNumberSuccess}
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
        position: 'relative',
    },
    listContainer: {
        marginTop: 2,
        backgroundColor: '#fff',
        borderRadius: 4,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        maxHeight: 200,
    },
    listScrollView: {
        maxHeight: 200,
    },
    listItem: {
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    listItemText: {
        fontSize: 16,
        fontWeight: '400',
        color: '#000',
        fontFamily: 'Roboto_400Regular',
    },
    noResultsText: {
        fontSize: 14,
        fontWeight: '400',
        color: '#676767',
        letterSpacing: 0.25,
        fontFamily: 'Roboto_400Regular',
    },
    postalCodeCard: {
        marginTop: 24,
        backgroundColor: '#E8F0FF',
        borderRadius: 8,
        padding: 16,
    },
    postalCodeText: {
        fontSize: 14,
        fontWeight: '400',
        letterSpacing: 0.25,
        color: '#000',
        fontFamily: 'Roboto_400Regular',
    },
    postalCodeBold: {
        fontSize: 14,
        fontWeight: '700',
        letterSpacing: 0.1,
        fontFamily: 'Roboto_700Bold',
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

export default AddContactsStep2Screen;
