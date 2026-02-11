import { MailboxSendRemitente } from '@/assets/svg/mailbox_send_remitente';
import { Button } from '@/components/ui/atoms/MerkenButton';
import { IconDimensionPeso } from '@/assets/svg/icon-dimesion-peso';
import { IconDestino } from '@/assets/svg/icon-destino';
import { IconReceptor } from '@/assets/svg/icon-receptor';
import { IconOrigen } from '@/assets/svg/icon-origen';
import AppBar from '@/components/ui/molecules/appbar';
import InfoCard from '@/components/ui/molecules/info_card/info_card';
import { InfoSnackbarAlert } from '@/components/ui/molecules/info_snackbar_alert';
import SteperRecovery from '@/components/ui/molecules/steper/steper_recovery';
import { ColorManager } from '@/constants/ColorManager';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface Flow8Props {
    onPagar: () => void;
    onBack: () => void;
    onInfoPress: () => void;
    onStepPress?: (stepIndex: number) => void;
    step: number;
    monto: string;
    montoSinDescuento: string;
    entregaTexto: string;
    tipoEnvio: string;
    descuentoActivo: boolean;
    // Variables para InfoCards
    remitente: string;
    medidas: string;
    destino: string;
    nombreReceptor: string;
    rutReceptor: string;
    correoReceptor: string;
    origen: string;
}

const Flow8: React.FC<Flow8Props> = ({
    onPagar,
    onBack,
    onInfoPress,
    onStepPress,
    step,
    monto,
    montoSinDescuento,
    entregaTexto,
    tipoEnvio,
    descuentoActivo,
    remitente,
    medidas,
    destino,
    nombreReceptor,
    rutReceptor,
    correoReceptor,
    origen,
}) => {
    return (
        <View style={styles.container}>
            <AppBar title="Resumen y confirmación" onBack={onBack} />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.stepperContainer}>
                    <SteperRecovery
                        activeStep={step}
                        labels={["", "", "", "", ""]}
                        icons={["person", "place", "inbox", "info", "checklist"]}
                        onStepPress={onStepPress}
                    />
                </View>

                {/* Container principal */}
                <View style={styles.summaryContainer}>
                    {/* Card interna */}
                    <View style={styles.innerCard}>
                        {/* Título del tipo de envío */}
                        <Text style={styles.titleText}>
                            {tipoEnvio}
                        </Text>

                        {/* Descuento condicional */}
                        {descuentoActivo && (
                            <View style={styles.discountSection}>
                                <Text style={styles.discountText}>
                                    Descuento aplicado
                                </Text>
                                <InfoSnackbarAlert
                                    icon='discount'
                                    text="Aliado bronce"
                                    styleText={styles.bold}
                                    subText='10% en el total del envío'
                                    backgroundColor={ColorManager.green299Merken}
                                    textColor={ColorManager.custom240}
                                    iconColor={ColorManager.custom240}
                                />
                            </View>
                        )}
                        <Text style={styles.valorTotalText}>
                            Valor total
                        </Text>
                        <View style={styles.priceContainer}>
                            <Text style={styles.montoText}>
                                ${monto}
                            </Text>
                            <Text style={styles.precioNormalText}>
                                Precio normal ${montoSinDescuento}
                            </Text>
                        </View>
                        <View style={styles.entregaContainer}>
                            <View style={styles.entregaTextContainer}>
                                {/* Entrega estimada card */}
                                <InfoSnackbarAlert
                                    backgroundColor={ColorManager.tertiaryContainer}
                                    textColor={ColorManager.tertiary20Merken}
                                    mixedText="Entrega estimada: "
                                    styledText={entregaTexto}
                                    styledTextStyle={styles.entregaBoldText}
                                />
                            </View>
                            <TouchableOpacity onPress={onInfoPress} style={{ marginLeft: 12 }}>
                                <Ionicons 
                                    name="information-circle" 
                                    size={20} 
                                    color={ColorManager.tertiary40Merken} 
                                />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Cards de confirmación*/}
                    <View style={styles.infoCardsContainer}>
                        <InfoCard
                            leftIconCustom={<MailboxSendRemitente />}
                            topText="Remitente"
                            bottomText={remitente}
                            hideBottomDivider
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                            containerStyle={{ marginTop: 0, marginBottom: 8 }}
                        />

                        <InfoCard
                            leftIconCustom={<IconDimensionPeso />}
                            topText="Medidas (ancho, largo, alto y peso)"
                            bottomText={medidas}
                            hideBottomDivider
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                            containerStyle={{ marginTop: 0, marginBottom: 8 }}
                        />

                        <InfoCard
                            leftIconCustom={<IconDestino />}
                            topText="Destino"
                            bottomText={destino}
                            hideBottomDivider
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                            containerStyle={{ marginTop: 0, marginBottom: 8 }}
                        />

                        <InfoCard
                            leftIconCustom={<IconReceptor />}
                            topText="Receptor"
                            bottomText={`${nombreReceptor}\\nRUT: ${rutReceptor}\\n${correoReceptor}`}
                            hideBottomDivider
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                            containerStyle={{ marginTop: 0, marginBottom: 8 }}
                        />

                        <InfoCard
                            leftIconCustom={<IconOrigen />}
                            topText="Origen"
                            bottomText={origen}
                            hideBottomDivider
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                            containerStyle={{ marginTop: 0, marginBottom: 8 }}
                        />
                    </View>

                    <InfoSnackbarAlert
                        text="Aún no dejes la bolsa en el buzón."
                        styleText={styles.boldText}
                        subText='Primero debes pagar y finalizar la admisión en la app.'
                    />
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <Button
                    text={`Pagar $${monto}`}
                    onPress={onPagar}
                    disabled={false}
                />
            </View>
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
        paddingHorizontal: 24,
        paddingTop: 24,
    },
    stepperContainer: {
        marginBottom: 8,
    },
    summaryContainer: {
        backgroundColor: ColorManager.secondary100,
        borderRadius: 8,
        padding: 16,
        marginBottom: 24,
    },
    innerCard: {
        backgroundColor: ColorManager.secondary99,
        borderRadius: 8,
        padding: 16,
    },
    titleText: {
        color: ColorManager.primary40,
        fontSize: 14,
        fontWeight: '600',
        lineHeight: 21,
        letterSpacing: 0.1,
        textAlign: 'center',
    },
    discountSection: {
        marginTop: 10,
        marginBottom: 10,
    },
    discountText: {
        color: ColorManager.secondary40,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        letterSpacing: 0.4,
        marginBottom: 8,
        textAlign: 'left',
    },
    footer: {
        padding: 24,
        backgroundColor: ColorManager.backgroundPrimary,
    },
    bold: {
        fontWeight: 'bold',
    },
    valorTotalText: {
        color: ColorManager.secondary40,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        letterSpacing: 0.4,
        marginBottom: 4,
        textAlign: 'left',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    montoText: {
        color: ColorManager.primary,
        fontSize: 24,
        fontWeight: '700',
        lineHeight: 32,
    },
    precioNormalText: {
        color: ColorManager.secondary20,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 18,
        letterSpacing: 0.4,
        textDecorationLine: 'line-through',
    },
    entregaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 16,
    },
    entregaTextContainer: {
        flex: 1,
    },
    entregaBoldText: {
        fontWeight: 'bold',
    },
    infoCardsContainer: {
        marginTop: 16,
        marginBottom: 16,
    },
    boldText: {
        fontWeight: 'bold',
    },
    infoCardTopText: {
        color: ColorManager.secondary40,
        fontWeight: '400',
        fontSize: 12,
        lineHeight: 18,
        letterSpacing: 0.4,
    },
    infoCardBottomText: {
        color: ColorManager.secondary20,
        fontWeight: '400',
        fontSize: 14,
        lineHeight: 21,
        letterSpacing: 0.25,
    },
});

export default Flow8;