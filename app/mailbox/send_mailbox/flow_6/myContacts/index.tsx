import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import AppBar from '@/components/ui/molecules/appbar';
import ContactCard from '@/components/ui/molecules/contact_card';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ContactItem } from './_layout';

interface MyContactsScreenProps {
    contacts: ContactItem[];
    selectedContactId: string | null;
    onSelectContact: (id: string) => void;
    onBack: () => void;
    onConfirm: () => void;
    searchTerm: string;
    setSearchTerm: (value: string) => void;
}

const MyContactsScreen: React.FC<MyContactsScreenProps> = ({
    contacts,
    selectedContactId,
    onSelectContact,
    onBack,
    onConfirm,
    searchTerm,
    setSearchTerm,
}) => {
    const filteredContacts = contacts.filter(contact => {
        const term = searchTerm.toLowerCase();
        if (!term) return true;
        return (
            contact.alias.toLowerCase().includes(term) ||
            contact.fullName.toLowerCase().includes(term) ||
            contact.addressLine.toLowerCase().includes(term) ||
            contact.commune.toLowerCase().includes(term)
        );
    });

    return (
        <View style={styles.container}>
            <AppBar title="Mis Contactos" onBack={onBack} />

            <View style={styles.content}>
                <TextInput
                    label="Buscar contacto"
                    placeholder="Ej: Juan Pérez"
                    leadingIcon={"search"}
                    value={searchTerm}
                    onChangeText={setSearchTerm}
                />

                <ScrollView
                    style={styles.list}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                >
                    {filteredContacts.map(contact => (
                        <ContactCard
                            key={contact.id}
                            alias={contact.alias}
                            name={contact.fullName}
                            phone={contact.phone}
                            address={contact.addressLine}
                            commune={contact.commune}
                            favorite={contact.isFavorite}
                            selected={selectedContactId === contact.id}
                            onPress={() => onSelectContact(contact.id)}
                        />
                    ))}
                </ScrollView>
            </View>

            <View style={styles.footer}>
                <Button
                    text="Seleccionar dirección"
                    onPress={onConfirm}
                    disabled={!selectedContactId}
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
    searchInput: {
        height: 48,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: ColorManager.secondary60,
        paddingHorizontal: 16,
        color: ColorManager.secondary20,
        marginBottom: 16,
        backgroundColor: ColorManager.secondary95,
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

export default MyContactsScreen;
