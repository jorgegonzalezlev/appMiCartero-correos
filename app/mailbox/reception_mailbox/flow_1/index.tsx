import { BarCodeImage } from '@/assets/svg/barcode-image';
import { ScanPuntoCarteros } from '@/assets/svg/scanPuntoCarteros';
import { Button } from '@/components/ui/atoms/MerkenButton';
import { TextInput } from "@/components/ui/atoms/MerkenInput";
import AppBar from '@/components/ui/molecules/appbar';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import Scanner from '@/components/ui/molecules/scanner';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LoadingContainer from "@/components/ui/molecules/loadingContainer";

interface Flow1ScreenProps {
    onContinue: () => void;
    onBack: () => void;
    isManualCodeExpanded: boolean;
    onManualCodeToggle: () => void;
    onCloseManualCode: () => void;
    expandedHeight: any;
    opacityAnimation: any;
    iconRotation: any;
    codeValue: string;
    onCodeChange: (text: string) => void;
    onScanCode: (data: string) => void;
    loading?: boolean;
    paquete?: boolean;
}

const Flow1Screen = ({
    onContinue,
    onBack,
    isManualCodeExpanded,
    onManualCodeToggle,
    onCloseManualCode,
    expandedHeight,
    opacityAnimation,
    iconRotation,
    codeValue,
    onCodeChange,
    onScanCode,
    loading,
    paquete,
}: Flow1ScreenProps) => {
    const insets = useSafeAreaInsets();

    return (
        <LoadingContainer loading={loading ?? false}>
        <View style={[styles.container, {paddingBottom: insets.bottom}]}>
            {/* AppBar */}
            <AppBar title="Admite tus envíos" onBack={onBack} />

            {/* Área de la cámara - Mitad superior */}
            <View style={styles.cameraContainer}>
                <Scanner
                    onScan={(result) => onScanCode(result.data)}
                    isActive={!isManualCodeExpanded}
                    tipo="qr"
                    paquete={paquete}
                />
            </View>

            {/* Modal inferior fijo - Mitad inferior */}
            {!isManualCodeExpanded ? (
                <View style={styles.bottomModal}>
                    {/* topBorder superior */}
                    <View style={styles.topBorder} />
                    <Text style={styles.instructionText}>
                        Apunta al código del buzón de Correos y escanéalo
                    </Text>

                    <View style={styles.scanContainer}>
                        <ScanPuntoCarteros />
                    </View>

                    <View style={styles.infoAlertContainer}>
                        <InfoSnackbarAlert
                            icon='info-outline'
                            text="Recuerda que todos los envíos deben tener la misma región."
                            backgroundColor={ColorManager.lightBlueTone95}
                            textColor={ColorManager.tertiary10Merken}
                            iconColor={ColorManager.tertiary10Merken}
                        />
                    </View>

                    {/* Botón para cambiar a modo manual */}
                    <View style={styles.manualInputWrapper}>
                        <TouchableOpacity
                            style={styles.manualInputContainer}
                            onPress={onManualCodeToggle}
                            activeOpacity={0.7}
                        >
                            <View style={styles.manualInputContent}>
                                <Text style={styles.manualInputText}>
                                    Ingresa el código tu mismo
                                </Text>
                                <Animated.View
                                    style={{
                                        transform: [{ rotate: iconRotation }]
                                    }}
                                >
                                    <MaterialIcons
                                        name="expand-circle-down"
                                        size={24}
                                        color={ColorManager.primary}
                                    />
                                </Animated.View>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <View style={styles.bottomModalManualCode}>
                    <View style={[styles.expandedHeader, { marginTop: 24 }]}>
                        <TouchableOpacity
                            style={styles.manualInputContainerOpen}
                            onPress={onCloseManualCode}
                            activeOpacity={0.7}
                        >
                            <View style={[styles.manualInputContent]}>
                                <Text style={[styles.manualInputText]}>
                                    Ingresa el código tu mismo
                                </Text>
                                <Animated.View
                                    style={{
                                        transform: [{ rotate: iconRotation }],
                                        marginLeft: 8
                                    }}
                                >
                                    <MaterialIcons
                                        name="expand-circle-down"
                                        size={24}
                                        color={ColorManager.primary}
                                    />
                                </Animated.View>
                            </View>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.barcodeContainer}>
                        <BarCodeImage />
                        <Text style={styles.barcodeText}>Escribe los caracteres que están debajo del código de barra</Text>
                    </View>

                    <View style={{ marginTop: 12, marginBottom: 12 }}>
                        <TextInput
                            label="Ingresa el código"
                            placeholder="Ej: 635897"
                            onChangeText={onCodeChange}
                            leading={undefined}
                            value={codeValue}
                            maxLength={paquete ? 26 : 10}
                        />
                    </View>

                    <View style={{ marginTop: 12, marginBottom: 12 }}>
                        <Button
                            text="Continuar"
                            onPress={onContinue}
                            disabled={loading}
                        />
                    </View>

                </View>

            )}
        </View>
        </LoadingContainer>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'transparent',
    },
    cameraContainer: {
        flex: 0.4, // 40% de la pantalla
        justifyContent: 'center',
        alignItems: 'center',
    },
    cameraText: {
        fontSize: 18,
        fontWeight: '600',
        color: ColorManager.onSurface,
        textAlign: 'center',
    },
    bottomModal: {
        flex: 0.6, // 60% de la pantalla
        backgroundColor: ColorManager.secondary100,
        paddingHorizontal: 24,
        paddingTop: 0,
        paddingBottom: 24,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    bottomModalManualCode: {
        flex: 0.6, // 60% de la pantalla
        backgroundColor: ColorManager.secondary95,
        paddingHorizontal: 24,
        paddingTop: 0,
        paddingBottom: 24,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    topBorder: {
        width: 87.75,
        height: 4,
        backgroundColor: ColorManager.secondary70,
        borderRadius: 2,
        alignSelf: 'center',
        marginTop: 24,
        marginBottom: 24,
    },
    instructionText: {
        fontSize: 16,
        fontWeight: '500',
        color: ColorManager.onSurface,
        textAlign: 'left',
        lineHeight: 21,
    },
    manualInputWrapper: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: ColorManager.secondary100,
    },
    manualInputContainer: {
        borderWidth: 1,
        borderColor: 'transparent',
        borderTopWidth: 1,
        borderTopColor: ColorManager.secondary70,
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
        borderRadius: 0,
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: ColorManager.secondary95,
        width: '100%',
    },
    manualInputContainerOpen: {
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    manualInputContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    manualInputText: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
        marginRight: 8,
    },
    scanContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 16,
    },
    infoAlertContainer: {
        marginTop: 8,
        marginBottom: 8,
    },
    expandedHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    barcodeContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
        paddingHorizontal: 8,
    },
    barcodeText: {
        fontSize: 12,
        fontWeight: '400',
        color: ColorManager.onSurface,
        lineHeight: 16,
        letterSpacing: 0.4,
        marginLeft: 12,
        flex: 1,
        flexWrap: 'wrap',
    },
});

export default Flow1Screen;