import { SumarioIcon } from '@/assets/svg/sumario';
import { Button } from '@/components/ui/atoms/MerkenButton';
import AppBar from '@/components/ui/molecules/appbar';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import SnackbarMerken from '@/components/ui/organism/snackbar';
import { ColorManager } from '@/constants/ColorManager';
import { MaterialIcons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface Flow10Props {
    handleIrAInicio: () => void;
    handleIrASeguimiento: () => void;
    discountEnabled: boolean;
    discountTitle: string;
    discountPercent: number;
    discountBaseText: string;
    discountMonto: string;
    totalEnvios: number;
    totalEnviosMonto: string;
    subtotalMonto: string;
    totalPagarMonto: string;
    monto: string;
    transactionCode: string;
    invoiceNumber: string;
    onDetalleEnvioPress: () => void;
}

const Flow10: React.FC<Flow10Props> = ({
    handleIrAInicio,
    handleIrASeguimiento,
    discountEnabled,
    discountTitle,
    discountPercent,
    discountBaseText,
    discountMonto,
    totalEnvios,
    totalEnviosMonto,
    subtotalMonto,
    totalPagarMonto,
    monto,
    transactionCode,
    invoiceNumber,
    onDetalleEnvioPress,
}) => {
    const [isDetalleEnvioOpen, setIsDetalleEnvioOpen] = React.useState(false);

    const [snackbarVisible, setSnackbarVisible] = React.useState(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState('');
    const [snackbarDuration, setSnackbarDuration] = React.useState(0);

    const handleToggleDetalleEnvio = () => {
        onDetalleEnvioPress();
        setIsDetalleEnvioOpen(prev => !prev);
    };

    const hideSnackbar = () => {
        setSnackbarVisible(false);
    };

    const handleCopyTransactionCode = async () => {
        try {
            await Clipboard.setStringAsync(transactionCode);
            setSnackbarMessage(`El código de transacción ${transactionCode}, se ha copiado al portapapeles`);
            setSnackbarDuration(3500);
            setSnackbarVisible(true);
        } catch (e) {
            console.error('Error copying transaction code to clipboard', e);
        }
    };

    return (
        <View style={styles.container}>
            <AppBar title="Pago exitoso" />

            <View style={styles.content}>
                <ScrollView
                    bounces={false}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={styles.contentInner}
                >
                    <InfoSnackbarAlert
                        icon='check'
                        text="Pago creado con exito"
                        backgroundColor={ColorManager.green299Merken}
                        textColor={ColorManager.custom240}
                        iconColor={ColorManager.custom240}
                    />

                    <View style={styles.generalCard}>
                        <Text style={styles.summaryTitle}>
                            Resumen de pago
                        </Text>

                        <View style={styles.summaryDivider} />

                        <View style={styles.summaryRow}>
                            <Text style={styles.summaryLabel}>
                                {`Total envíos (${totalEnvios})`}
                            </Text>
                            <Text style={styles.summaryAmount}>
                                ${totalEnviosMonto}
                            </Text>
                        </View>

                        <View style={styles.summaryDivider} />

                        {discountEnabled && (
                            <>
                                <Text style={styles.summaryDiscount}>
                                    Descuento aplicado
                                </Text>

                                <View style={{ marginVertical: 10 }}>
                                    <InfoSnackbarAlert
                                        icon='discount'
                                        text={discountTitle}
                                        styleText={styles.bold}
                                        subText={`${discountPercent}% ${discountBaseText}`}
                                        backgroundColor={ColorManager.green299Merken}
                                        textColor={ColorManager.custom240}
                                        iconColor={ColorManager.custom240}
                                    />
                                </View>

                                <View style={styles.summaryDivider} />
                            </>
                        )}

                        <View style={styles.summaryRow}>
                            <Text style={styles.summarySubtotalLabel}>
                                Subtotal
                            </Text>
                            <Text style={styles.summarySubtotalAmount}>
                                ${subtotalMonto}
                            </Text>
                        </View>

                        {discountEnabled && (
                            <View style={styles.summaryRowDiscount}>
                                <Text style={styles.summaryDiscountRowLabel}>
                                    {`Descuento -${discountPercent}%`}
                                </Text>
                                <Text style={styles.summaryDiscountRowAmount}>
                                    ${discountMonto}
                                </Text>
                            </View>
                        )}

                        {/* Total a pagar */}
                        <View style={styles.totalPayContainer}>
                            <Text style={styles.totalPayLabel}>
                                Total a pagar
                            </Text>
                            <Text style={styles.totalPayAmount}>
                                ${totalPagarMonto}
                            </Text>
                        </View>


                    </View>

                    <View style={styles.generalCard}>
                        <Text style={styles.summaryTitle}>
                            Datos Generales
                        </Text>

                        <View style={styles.summaryDivider} />

                        <View style={styles.transactionRow}>
                            <View style={styles.transactionLeftGroup}>
                                <View style={styles.transactionTextContainer}>
                                    <Text style={styles.transactionLabel}>
                                        Cód. Transacción
                                    </Text>
                                    <Text style={styles.transactionCode}>
                                        {transactionCode}
                                    </Text>
                                </View>

                                <TouchableOpacity
                                    onPress={handleCopyTransactionCode}
                                    activeOpacity={0.7}
                                    style={styles.copyIconButton}
                                >
                                    <MaterialIcons
                                        name="content-copy"
                                        size={24}
                                        color={ColorManager.secondary40}
                                    />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.invoiceContainer}>
                                <Text style={styles.transactionLabel}>
                                    N° de boleta
                                </Text>
                                <Text style={styles.transactionCode}>
                                    {invoiceNumber}
                                </Text>
                            </View>
                        </View>

                        {/* Detalle Envío */}
                        <View style={styles.summaryCard}>
                            <TouchableOpacity
                                style={styles.detalleEnvioRow}
                                onPress={handleToggleDetalleEnvio}
                                activeOpacity={0.7}
                            >
                                <SumarioIcon width={48} height={48} />

                                <Text style={styles.detalleEnvioLabel} numberOfLines={1}>
                                    Detalle
                                </Text>

                                <MaterialIcons
                                    name="chevron-right"
                                    size={24}
                                    color={ColorManager.primary}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View style={{ marginTop: 20, marginBottom: 32 }}>
                        <InfoSnackbarAlert
                            icon='info-outline'
                            text="Puedes hacer seguimiento de tus envíos ingresando la orden en el inicio."
                            backgroundColor={ColorManager.tertiaryContainer}
                            textColor={ColorManager.tertiary20Merken}
                            iconColor={ColorManager.tertiary20Merken}
                        />
                    </View>

                </ScrollView>
            </View>

            <View style={[styles.bottomContainer, { paddingBottom: 24 }]}>
                <View style={styles.buttonsColumn}>
                    {/* Botón Guardar a seguimiento */}
                    <View style={styles.buttonWrapper}>
                        <Button
                            text="Ir a seguimientos"
                            onPress={handleIrASeguimiento}
                            disabled={false}
                            outlined={true}
                            textColor={ColorManager.primary}
                            borderColor={ColorManager.primary}
                        />
                    </View>

                    {/* Botón Ir a inicio */}
                    <View style={styles.buttonWrapper}>
                        <Button
                            text="Ir a inicio"
                            onPress={handleIrAInicio}
                            disabled={false}
                        />
                    </View>
                </View>
            </View>

            <SnackbarMerken
                visible={snackbarVisible}
                message={snackbarMessage}
                duration={snackbarDuration}
                onHide={hideSnackbar}
            />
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
    },
    contentInner: {
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    generalCard: {
        width: '100%',
        backgroundColor: ColorManager.secondary100,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
        padding: 16,
        marginTop: 16,
    },
    summaryCard: {
        backgroundColor: ColorManager.secondary100,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
        padding: 16,
        marginTop: 16,
        alignSelf: 'center',
    },
    summaryTitleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    summaryTitle: {
        fontSize: 22,
        fontWeight: '500',
        color: ColorManager.primary,
        lineHeight: 28,
    },
    summaryDivider: {
        height: 1,
        backgroundColor: ColorManager.secondary40,
        marginVertical: 12,
        opacity: 0.5,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    summaryRowDiscount: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 11.5,
        marginBottom: 19.5
    },
    summaryLabel: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
    },
    summaryAmount: {
        fontSize: 14,
        fontWeight: '500',
        color: ColorManager.secondary40,
    },
    summaryDiscount: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
    },
    summarySubtotalLabel: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
    },
    summarySubtotalAmount: {
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
    },
    summaryDiscountRowLabel: {
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 21,
        letterSpacing: 0.25,
        color: ColorManager.custom240,
    },
    summaryDiscountRowAmount: {
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 21,
        letterSpacing: 0.25,
        color: ColorManager.custom240,
    },
    totalPayContainer: {
        marginTop: 24,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalPayLabel: {
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 28,
        letterSpacing: 0.1,
        color: ColorManager.secondary20,
        textAlign: 'center',
    },
    totalPayAmount: {
        fontSize: 36,
        fontWeight: '900',
        lineHeight: 42,
        color: ColorManager.primary,
        textAlign: 'center',
    },
    centerContent: {
        alignItems: 'center',
        width: '100%',
    },
    successIconContainer: {
        marginBottom: 32,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: ColorManager.inputSuccessV3,
        textAlign: 'center',
        marginBottom: 16,
        lineHeight: 32,
    },
    successDescription: {
        fontSize: 18,
        fontWeight: '600',
        color: ColorManager.primary,
        textAlign: 'center',
        marginBottom: 16,
        lineHeight: 24,
    },
    instructionText: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 32,
    },
    infoContainer: {
        width: '100%',
        backgroundColor: ColorManager.secondary100,
        borderRadius: 12,
        padding: 20,
        marginBottom: 24,
    },
    infoTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: ColorManager.primary,
        marginBottom: 16,
        textAlign: 'center',
    },
    infoText: {
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
        lineHeight: 20,
        marginBottom: 8,
    },
    transactionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
        marginBottom: 12,
    },
    transactionLeftGroup: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    transactionTextContainer: {
        marginLeft: 12,
    },
    invoiceContainer: {
        alignItems: 'flex-start',
        marginRight: 8,
    },
    copyIconButton: {
        marginLeft: 8,
    },
    detalleEnvioRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    detalleEnvioLabel: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.primary,
        marginLeft: 8,
        marginRight: 8,
    },
    transactionLabel: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 14,
        letterSpacing: 0.5,
        color: ColorManager.secondary40,
    },
    transactionCode: {
        marginTop: 4,
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 21,
        letterSpacing: 0.1,
        color: ColorManager.primary,
    },
    detalleEnvioText: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: '400',
        color: ColorManager.secondary40,
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
    bold: {
        fontWeight: 'bold',
    },
    bottomContainer: {
        paddingHorizontal: 16,
        backgroundColor: ColorManager.onPrimary,
        paddingTop: 16,
    },
    buttonsColumn: {
        flexDirection: 'column',
        gap: 12,
    },
    buttonWrapper: {
        width: '100%',
    },
});

export default Flow10;