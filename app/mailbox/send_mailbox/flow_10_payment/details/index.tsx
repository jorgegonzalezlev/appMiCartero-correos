import { MailboxSendRemitente } from '@/assets/svg/mailbox_send_remitente';
import AppBar from '@/components/ui/molecules/appbar';
import InfoCard from '@/components/ui/molecules/info_card/info_card';
import { ColorManager } from '@/constants/ColorManager';
import React from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';

interface Flow10DetailsProps {
    onBack: () => void;
    monto: string;
    montoSinDescuento: string;
    entregaTexto: string;
    tipoEnvio: string;
    descuentoActivo: boolean;
    remitente: string;
    medidas: string;
    destino: string;
    nombreReceptor: string;
    rutReceptor: string;
    correoReceptor: string;
    origen: string;
}

const Flow10DetailsScreen: React.FC<Flow10DetailsProps> = ({
    onBack,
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
            <AppBar title="Detalle" onBack={onBack} />

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.summaryContainer}>
                    <View style={styles.innerCard}>
                        <Text style={styles.titleText}>
                            {tipoEnvio}
                        </Text>

                        {descuentoActivo && (
                            <View style={styles.discountSection}>
                                <Text style={styles.discountText}>
                                    Descuento aplicado
                                </Text>
                                <Text style={styles.discountBadgeText}>
                                    Aliado bronce · 10% en el total del envío
                                </Text>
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

                        <Text style={styles.entregaLabel}>Entrega estimada:</Text>
                        <Text style={styles.entregaValue}>{entregaTexto}</Text>
                    </View>

                    <View style={styles.infoCardsContainer}>
                        <InfoCard
                            leftIconCustom={<MailboxSendRemitente />}
                            topText="Remitente"
                            bottomText={remitente}
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                        />

                        <InfoCard
                            leftIconCustom={<MailboxSendRemitente />}
                            topText="Medidas (ancho, largo, alto y peso)"
                            bottomText={medidas}
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                        />

                        <InfoCard
                            leftIconCustom={<MailboxSendRemitente />}
                            topText="Destino"
                            bottomText={destino}
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                        />

                        <InfoCard
                            leftIconCustom={<MailboxSendRemitente />}
                            topText="Receptor"
                            bottomText={`${nombreReceptor}\nRUT: ${rutReceptor}\n${correoReceptor}`}
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                        />

                        <InfoCard
                            leftIconCustom={<MailboxSendRemitente />}
                            topText="Origen"
                            bottomText={origen}
                            disableEdit={true}
                            topTextStyle={styles.infoCardTopText}
                            bottomTextStyle={styles.infoCardBottomText}
                            noBorder={true}
                            backgroundColor={ColorManager.secondary99}
                        />
                    </View>
                </View>
            </ScrollView>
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
        marginBottom: 4,
        textAlign: 'left',
    },
    discountBadgeText: {
        color: ColorManager.custom240,
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 14,
        letterSpacing: 0.4,
    },
    valorTotalText: {
        color: ColorManager.secondary40,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        letterSpacing: 0.4,
        marginTop: 12,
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
    entregaLabel: {
        marginTop: 16,
        color: ColorManager.secondary40,
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 14,
        letterSpacing: 0.4,
    },
    entregaValue: {
        color: ColorManager.secondary40,
        fontSize: 12,
        fontWeight: '700',
        lineHeight: 14,
        letterSpacing: 0.4,
        marginTop: 2,
    },
    infoCardsContainer: {
        marginTop: 16,
        marginBottom: 16,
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

export default Flow10DetailsScreen;
