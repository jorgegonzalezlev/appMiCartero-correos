import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from '@/components/ui/atoms/MerkenInput';
import AddressCard from '@/components/ui/molecules/address_card';
import AppBar from '@/components/ui/molecules/appbar';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AddressItem } from './_layout';

interface MyAddressesScreenProps {
    addresses: AddressItem[];
    selectedAddressId: string | null;
    onSelectAddress: (id: string) => void;
    onBack: () => void;
    onConfirm: () => void;
    searchTerm: string;
    setSearchTerm: (value: string) => void;
}

const MyAddressesScreen: React.FC<MyAddressesScreenProps> = ({
    addresses,
    selectedAddressId,
    onSelectAddress,
    onBack,
    onConfirm,
    searchTerm,
    setSearchTerm,
}) => {
    const filtered = addresses.filter(address => {
        const term = searchTerm.toLowerCase();
        if (!term) return true;
        return (
            address.alias.toLowerCase().includes(term) ||
            address.street.toLowerCase().includes(term) ||
            address.commune.toLowerCase().includes(term)
        );
    });

    return (
        <View style={styles.container}>
            <AppBar title="Mis Direcciones" onBack={onBack} />

            <View style={styles.content}>
                <TextInput
                    label="Ingresa nombre o dirección de contacto"
                    placeholder="Ej: Calle 123"
                    leadingIcon={"search"}
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                />

                <ScrollView
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                >
                    {filtered.map(address => (
                        <AddressCard
                            key={address.id}
                            alias={address.alias}
                            address={address.street}
                            additionalInfo={undefined}
                            commune={address.commune}
                            phone={''}
                            postalCode={''}
                            selected={selectedAddressId === address.id}
                            onPress={() => onSelectAddress(address.id)}
                        />
                    ))}
                </ScrollView>
            </View>

            <View style={styles.footer}>
                <Button
                    text="Seleccionar dirección"
                    onPress={onConfirm}
                    disabled={!selectedAddressId}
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
    list: {
        flex: 1,
    },
    listContent: {
        paddingBottom: 24,
        gap: 12,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
});

export default MyAddressesScreen;
