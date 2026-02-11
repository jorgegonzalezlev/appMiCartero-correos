import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

interface Props {
    dateShipped?: string;
    createdAt?: string;
    qrValue?: string;
}

const TrackingModalDelivered: React.FC<Props> = ({ dateShipped = '25/01/1996', createdAt = '25/12/2024', qrValue = 'hola mundo' }) => {
    const [expanded, setExpanded] = React.useState(false);

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={styles.col}>
                    <View style={styles.tagContainer}>
                        <Text style={styles.tagText}>A retirar el {dateShipped}</Text>
                    </View>

                    <Text style={styles.createdText}>Creado el {createdAt}</Text>
                </View>

                <TouchableOpacity onPress={() => setExpanded(!expanded)} style={styles.iconWrap} accessibilityLabel="Expandir">
                    <MaterialIcons name={expanded ? 'expand-less' : 'expand-more'} size={28} color={ColorManager.terciary40} />
                </TouchableOpacity>
            </View>

            {expanded && (
                <View style={styles.qrWrapper}>
                    <Text style={styles.qrHintText}>Muestra este QR al cartero</Text>

                    <View style={styles.qrPlaceholder}>
                        <QRCode
                            value={qrValue}
                            size={200}
                            color={ColorManager.secondary20}
                            backgroundColor={ColorManager.onPrimary}
                        />
                    </View>

                    <TouchableOpacity
                        style={styles.resumenRow}
                        activeOpacity={0.7}
                        onPress={() => console.log('ha sido tocado el resumen de retiro')}
                    >
                        <MaterialIcons name="format-list-bulleted" size={24} color={ColorManager.secondary40} />
                        <Text style={styles.resumenText}>Resumen de Retiro</Text>
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        minHeight: 80,
        borderWidth: 1,
        borderColor: ColorManager.chipBlueBorderColor,
        backgroundColor: ColorManager.backgroundChipBlue,
        borderRadius: 8,
        padding: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    col: {
        flex: 1,
    },
    label: {
        color: ColorManager.secondary40,
        fontSize: 12,
    },
    value: {
        color: ColorManager.terciary40,
        fontSize: 16,
        fontFamily: 'Roboto_500Medium',
    },
    iconWrap: {
        marginLeft: 12,
        justifyContent: 'center',
        alignItems: 'center',
        width: 40,
        height: 40,
    },
    qrWrapper: {
        marginTop: 16,
        alignItems: 'center',
        paddingVertical: 12,
    },
    qrPlaceholder: {
        borderWidth: 1,
        borderColor: 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        backgroundColor: ColorManager.onPrimary,
    },
    qrText: {
        color: ColorManager.secondary40,
        fontSize: 18,
        fontFamily: 'Roboto_500Medium',
    },
    qrHintText: {
        color: ColorManager.onSecondaryContainer,
        fontSize: 12,
        lineHeight: 21,
        letterSpacing: 0.4,
        fontFamily: 'Roboto_400Regular',
        marginBottom: 12,
    },
    tagContainer: {
        alignSelf: 'flex-start',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: ColorManager.tertiary95Merken,
        backgroundColor: 'transparent',
        paddingHorizontal: 8,
        paddingVertical: 6,
    },
    tagText: {
        fontSize: 14,
        lineHeight: 14,
        letterSpacing: 0.5,
        fontFamily: 'Roboto_500Medium',
        color: ColorManager.tertiary40Merken,
    },
    createdText: {
        marginTop: 8,
        color: ColorManager.onSecondaryContainer,
        fontSize: 12,
        lineHeight: 18,
        letterSpacing: 0.4,
        fontFamily: 'Roboto_400Regular',
    },
    resumenRow: {
        marginTop: 24,
        flexDirection: 'row',
        alignItems: 'center',
    },
    resumenText: {
        marginLeft: 8,
        color: ColorManager.secondary40,
        fontSize: 16,
        lineHeight: 28,
        letterSpacing: 0,
        fontFamily: 'Roboto_400Regular',
    },
});

export default TrackingModalDelivered;