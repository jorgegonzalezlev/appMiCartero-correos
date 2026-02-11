import { ColorManager } from '@/constants/ColorManager';
import { useSnackbar } from '@/hooks/useSnackbar';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Share, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface MailboxReceptionTrackingCardData {
    title: string;
    numeroTracking: string;
    creationDate: string;
}

interface MailboxReceptionTrackingCardProps {
    data: MailboxReceptionTrackingCardData;
    onCopyTracking?: (trackingNumber: string) => void;
}

const Mailbox_reception_tracking_card = ({ data, onCopyTracking }: MailboxReceptionTrackingCardProps) => {
    const { showSnackbar } = useSnackbar();
    
    const handleCopyPress = () => {
        console.log('Codigo presionado, para copiar:', data.numeroTracking);
        if (onCopyTracking) {
            onCopyTracking(data.numeroTracking);
            showSnackbar(`Código ${data.numeroTracking} copiado correctamente`);
        }
    };

    const handleSharePress = async () => {
        const shareText = `Hola! Te comparto el código de seguimiento de mi envío: ${data.numeroTracking}\n\nPuedes rastrearlo en la app Mi Cartero para ver el estado de entrega en tiempo real.`;
        
        try {
            await Share.share({
                message: shareText,
                title: 'Código de seguimiento - Mi Cartero'
            });
        } catch (error) {
            console.error('Error al compartir:', error);
        }
    };

    return (
        <View style={styles.cardContainer}>
            {/* Header con icono box y título */}
            <View style={styles.headerContainer}>
                <View style={styles.titleRow}>
                    <MaterialIcons 
                        name="inventory-2" 
                        size={20} 
                        color={ColorManager.primary} 
                    />
                    <Text style={styles.titleText}>
                        {data.title}
                    </Text>
                </View>
            </View>

            {/* Chip centrado con número de tracking y botón de copiar */}
            <View style={styles.chipContainer}>
                <View style={styles.chip}>
                    <Text style={styles.trackingText}>
                        {data.numeroTracking}
                    </Text>
                    <TouchableOpacity 
                        style={styles.copyButton}
                        onPress={handleCopyPress}
                        activeOpacity={0.7}
                    >
                        <MaterialIcons 
                            name="content-copy" 
                            size={24} 
                            color={ColorManager.primary} 
                        />
                    </TouchableOpacity>
                </View>
            </View>

            {/* Chip de compartir */}
            <View style={styles.shareContainer}>
                <TouchableOpacity 
                    style={styles.shareChip}
                    onPress={() => handleSharePress()}
                    activeOpacity={0.7}
                >
                    <MaterialIcons 
                        name="share" 
                        size={18} 
                        color={ColorManager.tertiary40Merken} 
                    />
                    <Text style={styles.shareText}>
                        Compartir Código
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Fecha de creación */}
            <View style={styles.dateContainer}>
                <Text style={styles.dateText}>
                    {data.creationDate}
                </Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: ColorManager.onPrimary,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
        // Sombras simplificadas
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    headerContainer: {
        marginBottom: 14,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    titleText: {
        fontSize: 16,
        fontWeight: '600',
        color: ColorManager.primary,
        letterSpacing: 0.1,
    },
    chipContainer: {
        alignItems: 'center',
        marginBottom: 12,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: ColorManager.secondary95,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        gap: 8,
    },
    trackingText: {
        fontSize: 14,
        fontWeight: '500',
        color: ColorManager.primary,
        letterSpacing: 0.1,
    },
    copyButton: {
        padding: 4,
    },
    dateContainer: {
        alignItems: 'flex-start',
    },
    dateText: {
        fontSize: 12,
        fontWeight: '400',
        color: ColorManager.secondary40,
        letterSpacing: 0.4,
        lineHeight: 21,
    },
    shareContainer: {
        alignItems: 'center',
        marginTop: 8,
        marginBottom: 14,
    },
    shareChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: ColorManager.tertiary95Merken,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
        gap: 6,
    },
    shareText: {
        fontSize: 12,
        fontWeight: '500',
        color: ColorManager.tertiary40Merken,
        letterSpacing: 0.1,
    },
});

export default Mailbox_reception_tracking_card;
export type { MailboxReceptionTrackingCardData };
