import { ColorManager } from '@/constants/ColorManager';
import { useSnackbar } from '@/hooks/useSnackbar';
import { MaterialIcons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React, { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CardTrackingProps = {
    trackingNumber: string;
    dateTracking?: Date;
    reference: string;
    nameReciver: string;
    onShowDetail: () => void;
    // Bookmark behavior
    isSaved?: boolean;
    onBookmarkSave?: () => void;
    onBookmarkDelete?: () => void;
    bookmarkDisabled?: boolean;
};

function capitalizeAllWord(str: string) {
    return str.replace(/\b\w/g, l => l.toUpperCase());
}

const CardTracking: React.FC<CardTrackingProps> = ({
    trackingNumber,
    dateTracking,
    reference,
    nameReciver,
    onShowDetail,
    isSaved = false,
    onBookmarkSave,
    onBookmarkDelete,
    bookmarkDisabled = false,
}) => {
    const { showSnackbar } = useSnackbar();
    const handleCopy = () => {
        Clipboard.setString(trackingNumber);
        showSnackbar('Número de seguimiento copiado en portapapeles');
    };

    const [confirmOpen, setConfirmOpen] = useState(false);
    const handleBookmarkPress = () => {
        if (bookmarkDisabled) return;
        setConfirmOpen(true);
    };
    const handleCloseConfirm = () => setConfirmOpen(false);
    const handleConfirmPrimary = () => {
        if (isSaved) {
            onBookmarkDelete && onBookmarkDelete();
        } else {
            onBookmarkSave && onBookmarkSave();
        }
        setConfirmOpen(false);
    };

    return (
        <>
        <View style={styles.container}>
            <View style={styles.card}>
                {/* Titulo con Icono */}
                <View style={styles.headerRow}>
                    <Text style={styles.title}>Resumen</Text>
                    <TouchableOpacity onPress={handleBookmarkPress} style={styles.iconButton} accessibilityRole="button" accessibilityLabel={isSaved ? 'Eliminar de guardados' : 'Guardar en seguimientos'} disabled={bookmarkDisabled}>
                        <MaterialIcons name={isSaved ? 'bookmark' : 'bookmark-outline'} size={24} color={ColorManager.secondaryContainer} />
                    </TouchableOpacity>
                </View>

                <View style={styles.divider} />

                {/* DATE */}
                <View style={styles.infoRow}>
                    <Text style={styles.label}>ÚLTIMA ACTUALIZACIÓN:</Text>
                    <Text style={styles.value}>
                        {dateTracking
                            ? dateTracking.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })
                            : ''}
                    </Text>
                </View>

                {/* OPTIONAL INFO REFERENCE */}
                {reference !== '' && (
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>REFERENCIA:</Text>
                        <Text style={styles.value}>{reference}</Text>
                    </View>
                )}

                {/* OPTIONAL INFO NAME RECIVER */}
                {nameReciver !== '' && (
                    <View style={styles.infoRow}>
                        <Text style={styles.label}>RECIBIDO POR:</Text>
                        <Text style={styles.value}>{capitalizeAllWord(nameReciver)}</Text>
                    </View>
                )}

                {/* NUMERO SEGUIMIENTO CON COPIA */}
                <Text style={styles.trackingLabel}>NÚMERO DE SEGUIMIENTO</Text>
                <TouchableOpacity style={styles.trackingButton} onPress={handleCopy}>
                    <Text style={styles.trackingNumber} numberOfLines={1} ellipsizeMode="middle">{trackingNumber}</Text>
                    <MaterialIcons name="content-copy" size={24} color={ColorManager.textPostalCode} />
                </TouchableOpacity>

                {/* Ver detalle */}
                <TouchableOpacity style={styles.detailButton} onPress={onShowDetail}>
                    <MaterialIcons name="expand-more" size={18} color={ColorManager.secondary40} />
                    <Text style={styles.detailText}>Ver detalle</Text>
                </TouchableOpacity>
            </View>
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
                    <Text style={styles.modalTitle}>{isSaved?'Eliminar seguimiento':'Guardar seguimiento'}</Text>
                    <Text style={styles.modalMessage}>
                        {isSaved
                            ? `¿Estás seguro que deseas eliminar N°${trackingNumber} de tus seguimientos guardados?`
                            : `¿Deseas guardar el N°${trackingNumber} en tus seguimientos guardados?`}
                    </Text>
                    <View style={styles.modalButtons}>
                        <TouchableOpacity
                            onPress={handleCloseConfirm}
                            style={[styles.modalButton, styles.cancelButton]}
                            accessibilityRole="button"
                            accessibilityLabel="Cancelar"
                        >
                            <Text style={styles.cancelText}>Cancelar</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={handleConfirmPrimary}
                            style={[styles.modalButton, styles.confirmButton]}
                            accessibilityRole="button"
                            accessibilityLabel={isSaved ? 'Eliminar de guardados' : 'Guardar seguimiento'}
                        >
                            <Text style={styles.confirmText}>{isSaved ? 'Eliminar' : 'Guardar'}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        minHeight: 147,
        padding: 8,
    },
    card: {
        backgroundColor: ColorManager.onPrimary,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: ColorManager.colorBorderSeguimientoCard,
        padding: 16,
        elevation: 0,
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    title: {
        fontWeight: '500',
        color: ColorManager.secondaryContainer,
        fontSize: 16,
        letterSpacing: 0.1,
        flex: 1,
    },
    iconButton: {
        padding: 0,
    },
    divider: {
        height: 1,
        backgroundColor: ColorManager.divider,        
        marginVertical: 10,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginVertical: 4,
    },
    label: {
        color: ColorManager.colorSeguimientoCard,
        fontWeight: '400',
        fontSize: 12,
        letterSpacing: 0.5,
        flex: 1,
    },
    value: {
        color: ColorManager.colorSeguimientoCard,
        fontWeight: '500',
        fontSize: 12,
        letterSpacing: 0.5,
        flex: 1,
        textAlign: 'right',
    },
    trackingLabel: {
        fontSize: 12,
        fontWeight: '500',
        letterSpacing: 0.5,
        color: ColorManager.terciary40,
        textAlign: 'center',
        marginTop: 16,
    },
    trackingButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: ColorManager.backgroundPostalCode,
        borderRadius: 8,
        padding: 8,
        marginTop: 8,
        justifyContent: 'space-between',
    },
    trackingNumber: {
        fontWeight: '500',
        fontSize: 16,
        letterSpacing: 0.1,
        flex: 1,
        textAlign: 'center',
        color: ColorManager.textPostalCode,
        flexShrink: 1,
        marginRight: 8,
    },
    detailButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#fff',
        padding: 12,
        marginTop: 12,
        justifyContent: 'center',
    },
    detailText: {
        fontWeight: '500',
        fontSize: 16,
        letterSpacing: 0.5,
        color: ColorManager.secondary40,
        marginLeft: 8,
        textAlign: 'center',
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

export default CardTracking;