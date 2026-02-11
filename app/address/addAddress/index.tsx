import Appbar from "@/components/ui/molecules/appbar";
import {useNavigation} from "expo-router";
import React from "react";
import {
    Keyboard,
    ScrollView,
    Text,
    TouchableWithoutFeedback,
    View,
} from "react-native";
// Usamos componentes locales equivalentes a la librería externa:
// Button -> components/ui/atoms/MerkenButton
// TextInput -> components/ui/atoms/MerkenInput
// AutocompleteInput -> components/ui/molecules/AutoComplete
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { AutocompleteInput } from "@/components/ui/molecules/AutoComplete";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {usePredictCommunes} from "@/hooks/usePredictCommunes";
import {usePredictAddresses} from "@/hooks/usePredictAddresses";
interface AddAddressScreenProps {
    alias: string;
    aliasSuccess: boolean;
    onAliasChange: (value: string) => void;
    commune: string;
    communeSuccess: boolean;
    onCommuneChange: (value: string) => void;
    onCommuneSelect: (value: string) => void;
    showCommuneList: boolean;
    street: string;
    streetSuccess: boolean;
    onStreetChange: (value: string) => void;
    onStreetSelect: (value: string) => void;
    showStreetList: boolean;
    streetNumber: string;
    streetNumberSuccess: boolean;
    onStreetNumberChange: (value: string) => void;
    houseApartment: string;
    houseApartmentSuccess: boolean;
    onHouseApartmentChange: (value: string) => void;
    phone: string;
    phoneSuccess: boolean;
    onPhoneChange: (value: string) => void;
    reference: string;
    referenceSuccess: boolean;
    onReferenceChange: (value: string) => void;
    postalCode: string | null;
    onSaveAddress: () => void;
    onDismissLists: () => void;
}

export default function AddAddressScreen({
                                             alias,
                                             aliasSuccess,
                                             onAliasChange,
                                             commune,
                                             communeSuccess,
                                             onCommuneChange,
                                             onCommuneSelect,
                                             showCommuneList,
                                             street,
                                             streetSuccess,
                                             onStreetChange,
                                             onStreetSelect,
                                             showStreetList,
                                             streetNumber,
                                             streetNumberSuccess,
                                             onStreetNumberChange,
                                             houseApartment,
                                             houseApartmentSuccess,
                                             onHouseApartmentChange,
                                             phone,
                                             phoneSuccess,
                                             onPhoneChange,
                                             reference,
                                             referenceSuccess,
                                             onReferenceChange,
                                             postalCode,
                                             onSaveAddress,
                                             onDismissLists,
                                         }: AddAddressScreenProps) {
    const insets = useSafeAreaInsets();
    const navigation = useNavigation();

    // Use prediction hooks to feed AutocompleteInput
    const {communes} = usePredictCommunes(commune, {minChars: 3});
    const {addresses} = usePredictAddresses(commune, street, {minChars: 3, enabled: !!commune});

    const isFormValid =
        aliasSuccess &&
        communeSuccess &&
        streetSuccess &&
        streetNumberSuccess &&
        phoneSuccess;


    return (
        <TouchableWithoutFeedback
            onPress={() => {
                Keyboard.dismiss();
                onDismissLists();
            }}
        >
            <View
                style={{
                    flex: 1,
                    paddingBottom: insets.bottom,
                    paddingStart: insets.left,
                    paddingEnd: insets.right,
                }}
            >
                <Appbar title={"Agregar dirección"} onBack={navigation.goBack}/>

                <ScrollView
                    style={{flex: 1}}
                    contentContainerStyle={{padding: 16}}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={{fontSize: 12, color: "#666", marginBottom: 24}}>
                        (*) Campos obligatorios
                    </Text>

                    <View style={{marginBottom: 24}}>
                        <TextInput
                            label="Alias de dirección *"
                            placeholder="Ingresa el alias de la dirección"
                            value={alias}
                            onChangeText={onAliasChange}
                            success={aliasSuccess}
                        />
                    </View>

                    <View style={{marginBottom: 24}}>
                        <AutocompleteInput
                            data={communes}
                            label="Comuna *"
                            placeholder="Ej: Antofagasta"
                            value={commune}
                            onChangeText={onCommuneChange}
                            onItemSelect={(item: any) => {
                                onCommuneSelect(item?.nombre ?? String(item))
                            }
                            }
                            success={communeSuccess}
                            disabled={!aliasSuccess}
                            minChars={3}
                            keepOpenOnSelect={false}
                        />
                    </View>

                    <View style={{marginBottom: 24}}>
                        <AutocompleteInput
                            data={addresses}
                            label="Calle *"
                            placeholder="Ej: Avenida Los Leones"
                            value={street}
                            onChangeText={onStreetChange}
                            onItemSelect={(item: any) => onStreetSelect(item?.direccion ?? String(item))}
                            success={streetSuccess}
                            disabled={!communeSuccess}
                            minChars={3}
                            keepOpenOnSelect={false}
                        />
                    </View>

                    <View style={{marginBottom: 24}}>
                        <TextInput
                            label="Número de calle *"
                            placeholder="Ej: 123"
                            value={streetNumber}
                            onChangeText={onStreetNumberChange}
                            success={streetNumberSuccess}
                            disabled={!streetSuccess}
                        />
                    </View>

                    <View style={{marginBottom: 24}}>
                        <TextInput
                            label="Casa / Dpto"
                            placeholder="Ej: Dpto 401"
                            value={houseApartment}
                            onChangeText={onHouseApartmentChange}
                            success={houseApartmentSuccess}
                            disabled={!streetNumberSuccess}
                        />
                    </View>

                    <View style={{marginBottom: 24}}>
                        <TextInput
                            label="Teléfono *"
                            placeholder="+56 9 XXXX XXXX"
                            value={phone}
                            onChangeText={onPhoneChange}
                            success={phoneSuccess}
                            disabled={!streetNumberSuccess}
                        />
                    </View>

                    <View style={{marginBottom: 24}}>
                        <TextInput
                            label="Referencia"
                            placeholder="Ej: Edificio Portal 2"
                            value={reference}
                            onChangeText={onReferenceChange}
                            success={referenceSuccess}
                            disabled={!streetNumberSuccess}
                        />
                    </View>

                    {postalCode && (
                        <View
                            style={{
                                backgroundColor: "#E3F2FD",
                                borderRadius: 8,
                                padding: 16,
                                marginBottom: 24,
                            }}
                        >
                            <Text style={{fontSize: 14}}>
                                El código postal es{" "}
                                <Text style={{fontWeight: "700"}}>{postalCode}</Text>
                            </Text>
                        </View>
                    )}

                    <View style={{marginBottom: 40}}>
                        <Button
                            text="Agregar dirección"
                            onPress={onSaveAddress}
                            disabled={!isFormValid}
                        />
                    </View>
                </ScrollView>
            </View>
        </TouchableWithoutFeedback>
    );
}
