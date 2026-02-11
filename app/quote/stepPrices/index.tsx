import React from "react";
import {Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {ColorManager} from "@/constants/ColorManager";
import AppBar from "@/components/ui/molecules/appbar";
import Button from "@/components/ui/atoms/button";
import {useNavigation} from "expo-router";
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {Ionicons, MaterialCommunityIcons, MaterialIcons} from "@expo/vector-icons";
import { TextInput as MerkenTextInput } from "@/components/ui/atoms/MerkenInput";
import usePriceStore from "@/stores/selling/price";
import ServiceCard from "@/components/ui/molecules/service_card";

const StepPricesScreen = () => {
    const navigation = useNavigation();
    const insets = useSafeAreaInsets();
    const { data: services, loading, error } = usePriceStore();
    const [sendModalOpen, setSendModalOpen] = React.useState(false);
    const [email, setEmail] = React.useState("");

    const isValidEmail = React.useMemo(() => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(email), [email]);

    return (
        <View style={{flex: 1, backgroundColor: ColorManager.backgroundPrimary, paddingBottom: insets.bottom}}>
            <AppBar title={"Cotizar envío"} onBack={() => navigation.goBack()}/>
            <ScrollView contentContainerStyle={styles.container}>
                {/* Header route info */}
                {/* <Text style={styles.routeText}>Rengo → San Fernando / Talla L</Text> */}
                <Text style={styles.serviceText}>Servicios disponibles</Text>

                {error && <Text style={{textAlign: 'center', marginTop: 20, color: ColorManager.error40Merken}}>Error: {error}</Text>}
                {loading && <Text style={{textAlign: 'center', marginTop: 20}}>Cargando servicios...</Text>}
                {!loading && services.length === 0 && <Text style={{textAlign: 'center', marginTop: 20}}>No se encontraron servicios disponibles.</Text>}

                {/* Service card */}
                {services.map((service) => (
                    <ServiceCard key={service.idServicio} service={service} />
                ))}

                {/* CTA buttons */}
                <View style={{gap: 12, marginTop: 8}}>
                    <Button title={'Enviar cotización'} onPress={() => setSendModalOpen(true)} icon={'email-arrow-right-outline'}/>
                    <Button title={'Cotizar de nuevo'} variant={'outlined'} onPress={() => navigation.goBack()} icon={'cash-sync'}/>
                </View>

                {/* Info notes */}
                <View style={styles.noteBoxWarning}>
                    <Ionicons name={"alert-circle"} size={24} color={ColorManager.custom020} style={{marginEnd: 16}}/>
                    <Text style={styles.noteTitle}>El precio indicado en los servicios no incluye retiro en domicilio. El precio final lo podrás ver en la pantalla de confirmación o pago.</Text>
                </View>
                <View style={styles.noteBoxInfo}>
                    <MaterialCommunityIcons name={"atom-variant"} size={24} color={ColorManager.tertiary10Merken} style={{marginEnd: 16}}/>
                    <Text style={styles.noteTitleInfo}>Crea tu cuenta de aliados y tendrás los mejores descuentos. Mientras más envíos hagas más descuentos tendrás.</Text>
                </View>
            </ScrollView>
            {/* Modal Enviar cotización */}
            <Modal visible={sendModalOpen} transparent animationType="fade" onRequestClose={() => setSendModalOpen(false)}>
                <View style={styles.modalBackdrop}>
                    <View style={styles.modalCard}>
                        <TouchableOpacity accessibilityRole={'button'} onPress={() => setSendModalOpen(false)} style={styles.modalCloseBtn}>
                            <Text style={styles.modalCloseText}>×</Text>
                        </TouchableOpacity>
                        <Text style={styles.modalTitle}>Enviar cotización</Text>
                        <Text style={styles.modalSubtitle}>Ingresa un correo electrónico para enviarte la cotización</Text>

                        <View style={{width: '100%', marginTop: 12}}>
                            <MerkenTextInput
                                value={email}
                                onChangeText={setEmail}
                                label={"Correo electrónico"}
                                placeholder={"nombre@dominio.cl"}
                                leadingIcon={'email-outline'}
                                success={!!email && isValidEmail}
                                error={!!email && !isValidEmail}
                                trailing={(props) => (
                                    !!email && isValidEmail ? (
                                        <MaterialCommunityIcons name={'check-bold'} size={20} color={ColorManager.custom240Merken} />
                                    ) : (!!email ? <MaterialCommunityIcons name={'alert-circle-outline'} size={20} color={ColorManager.error40Merken} /> : <></>)
                                )}
                            />
                        </View>

                        <View style={{width: '100%', gap: 12, marginTop: 16}}>
                            <Button title={'Hacer envío'} onPress={() => { /* aquí acción de envío */ }} disabled={!isValidEmail} />
                            <Button title={'Enviar cotización por correo'} variant={'outlined'} onPress={() => { /* futura acción */ }} />
                        </View>
                    </View>
                </View>
            </Modal>
        </View>
    );
};

export default StepPricesScreen

const styles = StyleSheet.create({
    container: {
        padding: 16,
        gap: 12
    },
    routeText: {
        color: ColorManager.primary,
        fontSize: 14,
        fontWeight: '500',
        textAlign: 'center',
        fontFamily: 'Roboto_500Medium',
        marginBottom: 4
    },
    serviceText: {
        color: ColorManager.backgroundNone,
        fontSize: 22,
        fontWeight: '500',
        textAlign: 'center',
        fontFamily: 'Roboto_500Medium',
        marginBottom: 4
    },
    modalBackdrop: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        alignItems: 'center'
    },
    modalCard: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        borderColor: ColorManager.secondary80
    },
    modalCloseBtn: {
        position: 'absolute',
        right: 8,
        top: 8,
        width: 32,
        height: 32,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center'
    },
    modalCloseText: {
        fontSize: 26,
        color: ColorManager.secondary40,
        lineHeight: 26
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: ColorManager.textPrimary,
        marginBottom: 4
    },
    modalSubtitle: {
        color: ColorManager.secondary40,
        marginBottom: 8
    },
    noteBoxWarning: {
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 16,
        backgroundColor: ColorManager.custom095Merken,
        borderRadius: 12,
        padding: 16,
    },
    noteBoxInfo: {
        alignItems: 'center',
        flexDirection: 'row',
        marginTop: 12,
        backgroundColor: ColorManager.lightblue195Merken,
        borderRadius: 12,
        padding: 16,
    },
    noteTitle: {
        color: ColorManager.custom020,
        flex: 1,
        flexShrink: 1,
        lineHeight: 18
    },
    noteTitleInfo: {
        color: ColorManager.tertiary10Merken,
        flex: 1,
        flexShrink: 1,
        lineHeight: 18
    }
});