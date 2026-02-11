import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { ColorManager } from "@/constants/ColorManager";

interface ServiceCardProps {
    service: {
        idServicio: number | string;
        nombreServicio: string;
        valor: number;
        descripcionServicio: string;
    };
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
    return (
        <View style={styles.card}>
            <View>
                <View style={{ alignItems: 'flex-end' }}>
                    {/* El tag económico está comentado en el original */}
                </View>
                <Text style={styles.serviceTitle}>{service.nombreServicio}</Text>
            </View>
            <Text style={styles.price}>${service.valor.toLocaleString('es-CL')}</Text>
            <View style={styles.estimateRow}>
                <View style={styles.estimateChip}>
                    <Text style={styles.estimateText}>Entrega estimada: {service.descripcionServicio}</Text>
                </View>
                <Text style={styles.infoIcon}>i</Text>
            </View>

            {/* Allies discounts */}
            <View style={styles.discountsBox}>
                <Text style={styles.discountsTitle}>Valores para Aliados (Descuento preferencial)</Text>
                <View style={styles.discountsGrid}>
                    <View style={[styles.discountItem, styles.discountBronze]}>
                        <Text style={[styles.discountTier, { color: ColorManager.custom020Merken }]}>Bronce</Text>
                        <Text style={[styles.discountSubtitle, { color: ColorManager.custom020Merken }]}>10% de descuento</Text>
                        <Text style={[styles.discountValue, { color: ColorManager.custom020Merken }]}>${Math.round(service.valor * 0.9).toLocaleString('es-CL')}</Text>
                    </View>
                    <View style={[styles.discountItem, styles.discountSilver]}>
                        <Text style={[styles.discountTier, { color: ColorManager.textPrimary }]}>Plata</Text>
                        <Text style={[styles.discountSubtitle, { color: ColorManager.textPrimary }]}>15% de descuento</Text>
                        <Text style={[styles.discountValue, { color: ColorManager.textPrimary }]}>${Math.round(service.valor * 0.85).toLocaleString('es-CL')}</Text>
                    </View>
                    <View style={[styles.discountItem, styles.discountGold]}>
                        <Text style={[styles.discountTier, { color: ColorManager.backgroundPreAdmissionSenderCard }]}>Oro</Text>
                        <Text style={[styles.discountSubtitle, { color: ColorManager.backgroundPreAdmissionSenderCard }]}>20% de descuento</Text>
                        <Text style={[styles.discountValue, { color: ColorManager.backgroundPreAdmissionSenderCard }]}>${Math.round(service.valor * 0.8).toLocaleString('es-CL')}</Text>
                    </View>
                    <View style={[styles.discountItem, styles.discountPlatinum]}>
                        <Text style={[styles.discountTier, { color: ColorManager.backgroundPreAdmissionSenderCard }]}>Platino</Text>
                        <Text style={[styles.discountSubtitle, { color: ColorManager.backgroundPreAdmissionSenderCard }]}>25% de descuento</Text>
                        <Text style={[styles.discountValue, { color: ColorManager.backgroundPreAdmissionSenderCard }]}>${Math.round(service.valor * 0.75).toLocaleString('es-CL')}</Text>
                    </View>
                </View>
            </View>
        </View>
    );
};

export default ServiceCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingBottom: 16,
        borderWidth: 1,
        borderColor: ColorManager.secondary80
    },
    serviceTitle: {
        marginTop: 8,
        color: ColorManager.primary,
        fontFamily: 'Roboto_500Medium',
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 14,
        letterSpacing: 0.5,
        textTransform: 'uppercase'
    },
    price: {
        marginTop: 8,
        fontSize: 24,
        fontFamily: 'Roboto_700Bold',
        fontWeight: '700',
        lineHeight: 32,
        color: ColorManager.textQuaternary
    },
    estimateRow: {
        marginTop: 8,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 8
    },
    estimateChip: {
        backgroundColor: ColorManager.tertiaryContainer,
        borderRadius: 8,
        paddingHorizontal: 8,
        paddingVertical: 4
    },
    estimateText: {
        color: ColorManager.terciary40,
        fontWeight: '400',
        fontFamily: 'Roboto_400Regular',
        fontSize: 12,
        fontStyle: 'normal',
        lineHeight: 18,
        letterSpacing: 0.4
    },
    infoIcon: {
        textAlign: 'center',
        width: 16,
        height: 16,
        borderRadius: 360,
        fontSize: 14,
        backgroundColor: ColorManager.terciary40,
        color: ColorManager.appBarBackgroundWhite,
        fontWeight: '700',
        marginEnd: 8
    },
    discountsBox: {
        display: 'none',
        marginTop: 16,
        borderWidth: 1,
        borderColor: ColorManager.secondary80,
        borderRadius: 12,
        padding: 12,
        backgroundColor: '#FFFFFF'
    },
    discountsTitle: {
        color: ColorManager.textPrimary,
        fontFamily: 'Roboto_400Regular',
        textAlign: 'center',
        fontSize: 12,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 18,
        letterSpacing: 0.4,
        marginBottom: 8
    },
    discountsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10
    },
    discountItem: {
        flexBasis: '48%',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 12
    },
    discountTier: {
        textAlign: 'center',
        fontFamily: 'Roboto_700Bold',
        fontSize: 14,
        fontStyle: 'normal',
        fontWeight: '700',
        lineHeight: 21,
        letterSpacing: 0.1,
        marginBottom: 2
    },
    discountSubtitle: {
        textAlign: 'center',
        color: ColorManager.textSecondary,
        fontFamily: 'Roboto_400Regular',
        fontSize: 14,
        fontStyle: 'normal',
        fontWeight: '400',
        lineHeight: 21,
        letterSpacing: 0.1,
        marginBottom: 6
    },
    discountValue: {
        textAlign: 'center',
        fontFamily: 'Roboto_700Bold',
        fontSize: 14,
        fontStyle: 'normal',
        fontWeight: '700',
        lineHeight: 21,
        letterSpacing: 0.1,
    },
    discountBronze: {
        backgroundColor: ColorManager.custom099
    },
    discountSilver: {
        backgroundColor: '#EFEFEF'
    },
    discountGold: {
        backgroundColor: ColorManager.custom020Merken
    },
    discountPlatinum: {
        backgroundColor: '#7B7B7B'
    },
});