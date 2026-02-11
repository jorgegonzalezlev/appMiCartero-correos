import AppBar from "@/components/ui/molecules/appbar";
import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useNavigation } from "expo-router";
import React, { useEffect, useMemo } from 'react';
import { Keyboard, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import { Button } from "@/components/ui/atoms/MerkenButton";
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import useContactsStore, { AddContactPayload } from '@/stores/contacts/contacts';

// Estructura interna para mostrar chips en UI
interface UIContactList { idList: number; nameList: string }

interface AddContactsStep3ScreenProps {
    selectedList: number;
    handleListSelect: (listId: number) => void;
    showCreateListModal: boolean;
    handleOpenCreateListModal: () => void;
    handleCloseCreateListModal: () => void;
    newListName: string;
    setNewListName: (text: string) => void;
    newListNameError: boolean;
    newListNameSuccess: boolean;
    handleCreateList: () => void;
    handleSaveContact: (payload?: Partial<AddContactPayload>) => void;
}

const AddContactsStep3Screen = ({
    selectedList,
    handleListSelect,
    showCreateListModal,
    handleOpenCreateListModal,
    handleCloseCreateListModal,
    newListName,
    setNewListName,
    newListNameError,
    newListNameSuccess,
    handleCreateList,
    handleSaveContact,
}: AddContactsStep3ScreenProps) => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const { contactLists, getContacts, createList, loading } = useContactsStore();

    // Mapear listas del store al formato usado por el componente
    const uiLists: UIContactList[] = useMemo(
        () => (contactLists || []).map(l => ({ idList: l.idLista, nameList: l.nombreLista })),
        [contactLists]
    );

    // Intentar cargar listas si no existen aún
    useEffect(() => {
        if (!contactLists || contactLists.length === 0) {
            try { getContacts(); } catch {}
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const dismissKeyboard = () => {
        Keyboard.dismiss();
    };

    const capitalizeWords = (text: string) => {
        return text.toLowerCase().replace(/\b\w/g, (char) => char.toUpperCase());
    };

    return (
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
            <LoadingContainer loading={loading}>
            <View style={[styles.container, { paddingBottom: insets.bottom }]}>
                <AppBar title="Agregar contacto" onBack={navigation.goBack} />
                <ScrollView 
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.content}>
                        {/* Paso 3 de 3 */}
                        <Text style={styles.stepText}>PASO 3 DE 3</Text>
                        
                        {/* Título */}
                        <Text style={styles.title}>Lista de contacto</Text>
                        
                        {/* Descripción */}
                        <Text style={styles.description}>
                            Debes asignar el nuevo contacto a una lista de contactos:
                        </Text>

                        {/* Lista de chips */}
                        <View style={styles.chipsContainer}>
                            {uiLists.length === 0 ? (
                                <Text style={{ color: '#6B7280' }}>No hay listas disponibles.</Text>
                            ) : (
                            <ScrollView 
                                horizontal 
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.chipsScrollContent}
                            >
                                {uiLists.map((list) => (
                                    <TouchableOpacity
                                        key={list.idList}
                                        style={[
                                            styles.chip,
                                            selectedList === list.idList && styles.chipSelected
                                        ]}
                                        onPress={() => handleListSelect(list.idList)}
                                    >
                                        {selectedList === list.idList && (
                                            <MaterialIcons 
                                                name="check" 
                                                size={18} 
                                                color="#0033A0" 
                                                style={styles.chipIcon}
                                            />
                                        )}
                                        <Text style={styles.chipText}>
                                            {capitalizeWords(list.nameList)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                            )}
                        </View>

                        {/* Botón crear nueva lista */}
                        <TouchableOpacity 
                            style={styles.createListButton}
                            onPress={handleOpenCreateListModal}
                        >
                            <MaterialIcons name="add" size={16} color="#0033A0" />
                            <Text style={styles.createListText}>Crear nueva lista</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>

                {/* Botón fijo en la parte inferior */}
                <View style={[styles.bottomBar, { paddingBottom: insets.bottom }]}>
                    <Button 
                        text="Guardar contacto" 
                        onPress={handleSaveContact}
                        disabled={selectedList === 0}
                    />
                </View>

                {/* Modal para crear nueva lista */}
                <Modal
                    visible={showCreateListModal}
                    transparent
                    animationType="slide"
                    onRequestClose={handleCloseCreateListModal}
                >
                    <TouchableWithoutFeedback onPress={handleCloseCreateListModal}>
                        <View style={styles.modalOverlay}>
                            <TouchableWithoutFeedback onPress={() => {}}>
                                <View style={[styles.modalContent, { paddingBottom: insets.bottom }]}>
                                    <Text style={styles.modalTitle}>Crear lista de contactos</Text>
                                    <Text style={styles.modalDescription}>
                                        Asigna un nombre a esta lista
                                    </Text>

                                    <View style={styles.modalInputContainer}>
                                        <TextInput
                                            value={newListName}
                                            onChangeText={setNewListName}
                                            label="Alias de la lista *"
                                            placeholder="Ej: Familia"
                                            success={newListNameSuccess}
                                            error={newListNameError}
                                            helperText={newListNameError ? 'Debe contener más de 2 caracteres' : undefined}
                                        />
                                    </View>

                                    <View style={styles.modalButtons}>
                                        <TouchableOpacity 
                                            style={styles.cancelButton}
                                            onPress={handleCloseCreateListModal}
                                        >
                                            <Text style={styles.cancelButtonText}>Cancelar</Text>
                                        </TouchableOpacity>
                                        
                                        <View style={styles.buttonSpacer} />
                                        
                                        <View style={styles.assignButtonContainer}>
                                            <Button 
                                                text="Asignar" 
                                                onPress={async () => {
                                                    try {
                                                        handleCloseCreateListModal();
                                                        const name = capitalizeWords(newListName?.trim() || "");
                                                        if (!name) return;
                                                        await createList(name);
                                                        setNewListName("");
                                                    } catch (e) {
                                                        // El store maneja el estado de error; aquí evitamos romper la UI
                                                    }
                                                }}
                                                disabled={!newListNameSuccess}
                                            />
                                        </View>
                                    </View>
                                </View>
                            </TouchableWithoutFeedback>
                        </View>
                    </TouchableWithoutFeedback>
                </Modal>
            </View>
            </LoadingContainer>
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
    },
    title: { 
        fontSize: 16,
        fontWeight: '700',
        marginTop: 8,
        color: '#000',
    },
    description: {
        fontSize: 14,
        fontWeight: '400',
        color: '#000',
        marginTop: 24,
    },
    chipsContainer: {
        marginTop: 12,
    },
    chipsScrollContent: {
        paddingRight: 24,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#D1D1D1',
        backgroundColor: '#fff',
        marginRight: 8,
    },
    chipSelected: {
        backgroundColor: '#E8F0FF',
        borderColor: '#0033A0',
    },
    chipIcon: {
        marginRight: 4,
    },
    chipText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#000',
    },
    createListButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 12,
        paddingVertical: 12,
    },
    createListText: {
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 0.5,
        color: '#0033A0',
        marginLeft: 11,
    },
    bottomBar: {
        backgroundColor: '#fff',
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 16,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: '#fff',
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        padding: 16,
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#000',
        textAlign: 'center',
    },
    modalDescription: {
        fontSize: 16,
        fontWeight: '400',
        color: '#676767',
        textAlign: 'center',
        marginTop: 16,
    },
    modalInputContainer: {
        marginTop: 16,
    },
    modalButtons: {
        flexDirection: 'row',
        marginTop: 26,
        gap: 8,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#0033A0',
        backgroundColor: '#fff',
        alignItems: 'center',
    },
    cancelButtonText: {
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 0.5,
        color: '#0033A0',
    },
    buttonSpacer: {
        width: 8,
    },
    assignButtonContainer: {
        flex: 1,
    },
});

export default AddContactsStep3Screen;
