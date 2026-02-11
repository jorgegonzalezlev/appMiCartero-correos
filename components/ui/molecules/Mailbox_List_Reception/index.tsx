import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface MailboxReceptionData {
    title: string;
    destino: string;
    nombre: string;
    apellido: string;
    rut: string;
    codigo: string;
}

interface MailboxListReceptionProps {
    data: MailboxReceptionData;
}

const Mailbox_List_Reception = ({ data }: MailboxListReceptionProps) => {
    // Función para capitalizar texto correctamente con tildes
    const capitalizeText = (text: string) => {
        return text.toLowerCase().replace(/(^|\s)[a-záéíóúñü]/g, (match) => match.toUpperCase());
    };

    const destinatario = `${capitalizeText(data.nombre)} ${capitalizeText(data.apellido)}`;
    const destinoCapitalizado = capitalizeText(data.destino);

    return (
        <View style={styles.cardContainer}>
            {/* Header con título y chip de código */}
            <View style={styles.headerContainer}>
                <View style={styles.titleContainer}>
                    <MaterialIcons 
                        name="inventory-2" 
                        size={12} 
                        color={ColorManager.primary} 
                        style={styles.boxIcon}
                    />
                    <Text style={styles.titleText}>{data.title}</Text>
                </View>
                <View style={styles.chipContainer}>
                    <Text style={styles.chipText}>Cód: {data.codigo}</Text>
                </View>
            </View>
            
            {/* Información del destinatario */}
            <View style={styles.infoContainer}>
                <Text style={styles.infoText}>
                    <Text style={styles.labelText}>Destino: </Text>
                    <Text style={styles.contentText}>{destinoCapitalizado}</Text>
                </Text>
                
                <Text style={styles.infoText}>
                    <Text style={styles.labelText}>Destinatario: </Text>
                    <Text style={styles.contentText}>{destinatario}</Text>
                </Text>
                
          {/*      <Text style={styles.infoText}>
                    <Text style={styles.labelText}>RUT: </Text>
                    <Text style={styles.contentText}>{data.rut}</Text>
                </Text>*/}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: ColorManager.secondary100,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    },
    headerContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    titleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        marginRight: 8,
    },
    boxIcon: {
        marginRight: 4,
    },
    titleText: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.primary,
    },
    chipContainer: {
        backgroundColor: ColorManager.tertiary95Merken,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    chipText: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        letterSpacing: 0.4,
        color: ColorManager.tertiary20Merken,
    },
    infoContainer: {
        gap: 6,
    },
    infoText: {
        fontSize: 12,
        lineHeight: 18,
        color: ColorManager.onSurface,
    },
    labelText: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        letterSpacing: 0.4,
        color: ColorManager.secondary20,
    },
    contentText: {
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 18,
        letterSpacing: 0.1,
        color: ColorManager.onSurface,
    },
});

export default Mailbox_List_Reception;
export type { MailboxReceptionData };
