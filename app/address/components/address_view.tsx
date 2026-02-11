import React, {useState} from "react";
import {Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import AddressCard from "@/components/ui/molecules/address_card";
import useAddressesStore, {Address} from "@/stores/addresses/addresses";
import { Button } from "@/components/ui/atoms/MerkenButton";
import {useRouter} from "expo-router";
import {ColorManager} from "@/constants/ColorManager";

interface AddressViewProps {
    addresses?: Address[] | undefined;
}

export default function AddressView({addresses}: AddressViewProps) {
    const list = addresses ?? [];
    const {deleteAddress, setFavoriteAddress} = useAddressesStore()
    const router = useRouter()

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null);

    const handleFavoritePress = (id: number, isFavorite: boolean) => {
        if (!isFavorite) {
            setSelectedAddressId(id);
            setModalVisible(true);
        }
    };

    const confirmFavorite = async () => {
        if (selectedAddressId !== null) {
            await setFavoriteAddress(selectedAddressId);
            setModalVisible(false);
            setSelectedAddressId(null);
        }
    };

    return (
        <View style={{flex: 1}}>
            <ScrollView contentContainerStyle={{padding: 16}}>
                {list.map((a) => (
                    <AddressCard
                        key={a.uuid || String(a.id)}
                        alias={a.nombreDireccion}
                        address={[a.calle, a.numero].filter(Boolean).join(" ")}
                        additionalInfo={a.casaDepto || a.referencia}
                        commune={a.comuna}
                        phone={a.telefono || a.telefonoContacto || ""}
                        postalCode={a.codigoPostal || ""}
                        favorite={!!a.esFavorito}
                        onEdit={() => {
                            // Navegar a editar dirección pasando los datos por parámetro para precargar el formulario
                            router.push({
                                pathname: '/address/editAddress',
                                params: {
                                    id: String(a.id ?? ''),
                                    alias: a.nombreDireccion ?? '',
                                    commune: a.comuna ?? '',
                                    street: a.calle ?? '',
                                    streetNumber: a.numero ? String(a.numero) : '',
                                    houseApartment: a.casaDepto ?? '',
                                    phone: a.telefono || a.telefonoContacto || '',
                                    reference: a.referencia ?? '',
                                    postalCode: a.codigoPostal ?? '',
                                },
                            })
                        }}
                        onDelete={() => {
                            deleteAddress(a.id)
                        }}
                        onFavoritePress={() => handleFavoritePress(a.id, !!a.esFavorito)}
                    />
                ))}
            </ScrollView>

            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Confirmación</Text>
                        <Text style={styles.modalMessage}>
                            Se va seleccionar esa dirección como favorita y reemplazando la anterior.
                        </Text>
                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                onPress={() => setModalVisible(false)}
                                style={[styles.modalButton, styles.cancelButton]}
                            >
                                <Text style={styles.cancelText}>Cancelar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={confirmFavorite}
                                style={[styles.modalButton, styles.confirmButton]}
                            >
                                <Text style={styles.confirmText}>Confirmar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContent: {
        backgroundColor: ColorManager.onPrimary,
        borderRadius: 12,
        padding: 20,
        width: '100%',
    },
    modalTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: ColorManager.primary,
        marginBottom: 8,
    },
    modalMessage: {
        fontSize: 14,
        color: ColorManager.secondary40,
        marginBottom: 16,
    },
    modalButtons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        alignItems: 'center',
    },
    modalButton: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8,
    },
    cancelButton: {
        backgroundColor: ColorManager.secondary80,
    },
    confirmButton: {
        backgroundColor: ColorManager.primary,
        marginLeft: 12,
    },
    cancelText: {
        color: ColorManager.secondary20,
        fontWeight: '500',
    },
    confirmText: {
        color: ColorManager.onPrimary,
        fontWeight: '500',
    },
});
