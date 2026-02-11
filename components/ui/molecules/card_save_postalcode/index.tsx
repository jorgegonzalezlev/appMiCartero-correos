import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React, { useContext } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type CardSaveZipCodeProps = {
    alias: string;
    direccionCompleta: string;
    codPostal: string;
    idCodPostal: string;
    favEnabled: boolean;
    onFavOptions: (params: { idCodPostal: string; alias: string; direccion: string; codPostal: string }) => void;
    onOptions: (params: { idCodPostal: string; alias: string; direccion: string; codPostal: string }) => void;
};

const CardSaveZipCode: React.FC<CardSaveZipCodeProps> = ({
    alias,
    direccionCompleta,
    codPostal,
    idCodPostal,
    favEnabled,
    onFavOptions,
    onOptions,
}) => {

    const handleCopy = async () => {
        try {
            await Clipboard.setStringAsync(codPostal);
            //showSnackbar(`Código postal ${codPostal} ha sido copiado`, 3000);
        } catch (e) {
            console.error('Error copying to clipboard', e);
            //showSnackbar('No se pudo copiar el código', 3000);
        }
    };

    return (
        <View style={styles.card}>
            <View style={styles.inner}>
                <View style={styles.headerRow}>
                    {favEnabled && (
                        <MaterialIcons name="push-pin" size={20} color={ColorManager.cardAliasTitle} />
                    )}
                    {favEnabled && <View style={{ width: 12 }} />}
                    <View style={styles.aliasContainer}>
                        <Text numberOfLines={1} ellipsizeMode="tail" style={styles.aliasText}>
                            {alias}
                        </Text>
                    </View>
                    <View style={{ flex: 1 }} />
                    <TouchableOpacity
                        style={styles.iconButton}
                        onPress={() =>
                            favEnabled
                                ? onFavOptions({ idCodPostal, alias, direccion: direccionCompleta, codPostal })
                                : onOptions({ idCodPostal, alias, direccion: direccionCompleta, codPostal })
                        }
                    >
                        <MaterialIcons name="more-vert" size={20} color={ColorManager.cardSaveIcon} />
                    </TouchableOpacity>
                </View>

                <View style={styles.spacer8} />
                <View style={styles.divider} />
                <View style={styles.spacer8} />

                <View style={styles.row}>
                    <View style={{ flex: 1, paddingRight: 5, minWidth: 0 }}>
                        <Text style={styles.direccionText}>
                            {direccionCompleta}
                        </Text>
                    </View>
                </View>

                <View style={styles.spacer16} />
                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.codPostalLabel} numberOfLines={1}>
                            CÓD. POSTAL:
                        </Text>
                    </View>
                </View>

                <View style={styles.spacer8} />

                <View style={styles.row}>
                    <View style={{ flex: 1 }}>
                        <TouchableOpacity style={styles.codPostalButton} onPress={handleCopy}>
                            <View style={styles.codPostalButtonContent}>
                                <Text style={styles.codPostalText} numberOfLines={1} ellipsizeMode="tail">{codPostal}</Text>
                                <MaterialIcons style={styles.codPostalIcon} name="content-copy" size={24} color={ColorManager.textPostalCode} />
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.spacer12} />
            </View>
            {/* Snackbar se muestra desde el layout global */}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: ColorManager.colorBorderSeguimientoCard,
        overflow: 'hidden',
        elevation: 0,
    },
    inner: {
        padding: 16,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    aliasContainer: {
        flex: 9,
        minWidth: 0, // permite elipsis correcta dentro de filas flex
    },
    aliasText: {
        fontWeight: '500',
        color: ColorManager.cardAliasTitle,
        fontSize: 14,
        letterSpacing: 0.1,
    },
    iconButton: {
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    divider: {
        height: 1,
        backgroundColor: ColorManager.dividerColor,
        width: '100%',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    direccionText: {
        fontWeight: '500',
        letterSpacing: 0.1,
        fontSize: 14,
        color: ColorManager.subCardTextZipCode,
    },
    codPostalLabel: {
        fontWeight: '400',
        fontSize: 12,
        letterSpacing: 0.5,
        color: ColorManager.textTerciary,
    },
    codPostalButton: {
        width: '100%',
        backgroundColor: ColorManager.backgroundPostalCode,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: 'transparent',
        padding: 0,
    },
    codPostalButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 8,
        paddingRight: 36, // reserva espacio para el icono absoluto y evita solapamiento
        position: 'relative',
    },
    codPostalText: {
        fontWeight: '500',
        fontSize: 16,
        letterSpacing: 0.1,
        color: ColorManager.textPostalCode,
        flexShrink: 1,
    },
    codPostalIcon: {
        position: 'absolute',
        right: 8,
    },
    spacer8: {
        height: 8,
    },
    spacer12: {
        height: 12,
    },
    spacer16: {
        height: 16,
    },
});

export default CardSaveZipCode;