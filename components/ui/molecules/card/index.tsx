import {ShippingSnackbarContext, ShippingViewContext} from '@/app/tracking/_layout';
import { ColorManager } from '@/constants/ColorManager';
import {Ionicons, MaterialIcons} from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React, { useContext, useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface CardSimpleProps {
    text: string;
    date: string;
    trackingNumber: string;
    onShowDetail?: () => void;
}

const CardSimple: React.FC<CardSimpleProps> = ({ text, date, trackingNumber, onShowDetail }) => {
    const { showSnackbar, onSummaryPress } = useContext(ShippingSnackbarContext);
    const {deleteSavedShipment} = useContext(ShippingViewContext);

    const handleCopy = async () => {
        try {
            await Clipboard.setStringAsync(trackingNumber);
            showSnackbar(`Código de seguimiento ${trackingNumber} ha sido copiado`, 3000);
        } catch (e) {
            console.error('Error copying to clipboard', e);
            showSnackbar('No se pudo copiar el código', 3000);
        }
    };

    const [confirmOpen, setConfirmOpen] = useState(false);
    const handleBookmarkPress = () => setConfirmOpen(true);
    const handleCloseConfirm = () => setConfirmOpen(false);
    const handleConfirmDelete = () => {
        // Aquí podrías disparar la acción real de eliminación si aplica
        deleteSavedShipment(trackingNumber).then(r => setConfirmOpen(false))
    };

    return (
        <>
        <View style={styles.card}>
            <View style={styles.row}>
                <Text style={styles.textAlias}>{text}</Text>
                <TouchableOpacity onPress={handleBookmarkPress} accessibilityRole="button" accessibilityLabel="Eliminar de guardados">
                <Ionicons name="bookmark" size={24} color={ColorManager.primary} style={styles.icon} />
                </TouchableOpacity>
            </View>
            <View style={styles.divider} />
            <Text style={styles.date}>{date}</Text>
            <Text style={styles.trackingLabel}>Número de seguimiento:</Text>
            <View style={styles.trackingRow}>
                <Text style={styles.trackingNumberText} numberOfLines={1} ellipsizeMode="middle">{trackingNumber}</Text>
                <TouchableOpacity
                    onPress={handleCopy}
                    accessibilityLabel="Copiar número de seguimiento"
                    style={styles.copyButton}
                >
                    <MaterialIcons name="content-copy" size={24} color={ColorManager.primary} />
                </TouchableOpacity>
            </View>
            <TouchableOpacity style={styles.summaryRow} onPress={onShowDetail ?? onSummaryPress} accessibilityRole="button" accessibilityLabel="Ver detalle">
                <MaterialIcons name="format-list-bulleted" size={24} color={ColorManager.secondary40} />
                <Text style={styles.summaryText}>Ver detalle</Text>
            </TouchableOpacity>
        </View>
        {/* Modal de confirmación */}
        <Modal
            visible={confirmOpen}
            transparent
            animationType="fade"
            onRequestClose={handleCloseConfirm}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.modalContent}>
                    <Text style={styles.modalTitle}>Eliminar de guardados</Text>
                    <Text style={styles.modalMessage}>
                        ¿Estás seguro que deseas eliminar{' '}
                        <Text style={styles.modalMessageBold}>{`N°${trackingNumber}`}</Text>
                        {' '}de tus seguimientos guardados?
                    </Text>
                    <View style={styles.modalButtons}>
                        <TouchableOpacity
                            onPress={handleCloseConfirm}
                            style={[styles.modalButton, styles.cancelButton]}
                        >
                            <Text style={styles.cancelText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handleConfirmDelete}
                            style={[styles.modalButton, styles.confirmButton]}
                        >
                            <Text style={styles.confirmText}>Eliminar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    card: {
        borderWidth: 1,
        borderColor: '#e0e0e0',
        borderRadius: 8,
        padding: 16,
        backgroundColor: ColorManager.cardBackgroundColor,
        shadowColor: ColorManager.secondary40,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        width: '100%',
        alignSelf: 'stretch',
    },
    textAlias: {
        fontSize: 16,
        fontWeight: '500',
        letterSpacing: 0.1,
        color: ColorManager.primary,
        flex: 1,
        flexShrink: 1,
        flexWrap: 'wrap',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        justifyContent: 'space-between',
    },
    icon: {
        marginLeft: 8,
        width: 24,
        height: 24,
    },
    divider: {
        marginVertical: 8,
        height: 1,
        width: '100%',
        backgroundColor: ColorManager.divider,
    },
    date: {
        color: ColorManager.onSecondaryContainer,
        fontSize: 12,
        fontWeight: '400',
        letterSpacing: 0.4,
        lineHeight: 21,
    },
    trackingLabel: {
        textAlign: 'center',
        color: ColorManager.secondary40,
        fontSize: 12,
        fontWeight: '400',
        letterSpacing: 0.4,
        lineHeight: 14,
        paddingTop: 16,
    },
    trackingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 8,
    },
    trackingNumberText: {
        color: ColorManager.primary,
        fontSize: 24,
        fontWeight: '700',
        letterSpacing: 0.4,
        flex: 1,
        flexShrink: 1,
        marginRight: 8,
    },
    copyButton: {
        marginLeft: 8,
        width: 24,
        height: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        paddingTop: 12,
        paddingBottom: 8,
    },
    summaryText: {
        marginLeft: 8,
        color: ColorManager.secondary40,
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 28,
    },
    // Modal styles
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
    modalMessageBold: {
        fontSize: 14,
        fontWeight: '700',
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

export default CardSimple;