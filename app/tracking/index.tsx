import CardSimple from '@/components/ui/molecules/card';
import CardTracking from '@/components/ui/molecules/card_tracking';
import {InfoSnackbarAlert} from '@/components/ui/molecules/info_snackbar_alert';
import LoadingContainer from '@/components/ui/molecules/loadingContainer';
import TabSelector from '@/components/ui/molecules/tab_selector';
import TrackingModalDelivered from '@/components/ui/molecules/tracking_modal_delivered';
import TrackingModalInfo from '@/components/ui/molecules/tracking_modal_info';
import {ColorManager} from '@/constants/ColorManager';
import React, {useContext} from 'react';
import {RefreshControl, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Button} from "@/components/ui/atoms/MerkenButton";
import {TextInput} from "@/components/ui/atoms/MerkenInput";
import {ShippingSnackbarContext, ShippingTabContext, ShippingViewContext} from './_layout';
import {useSafeAreaInsets} from "react-native-safe-area-context";
import {useNavigation, useRouter} from "expo-router";
import AppBar from "@/components/ui/molecules/appbar";

const TrackingScreen = () => {
    const {selectedIndex, setSelectedIndex} = useContext(ShippingTabContext);
    const {
        modalVisible,
        setModalVisible,
        trackingCode,
        setTrackingCode,
        selectedChip,
        searchTracking,
        loading,
        trackingResult,
        savedShipments,
        fetchSavedShipments,
        deleteSavedShipment,
        refreshSavedShipments,
        shipmentsLoading,
        saveTracking,
    } = useContext(ShippingViewContext);
    const { showSnackbar } = useContext(ShippingSnackbarContext);
    const navigation = useNavigation();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    return (
        <LoadingContainer loading={loading || shipmentsLoading}>
            <View style={{flex: 1, backgroundColor: ColorManager.onPrimary, paddingBottom: insets.bottom}}>
                <AppBar
                    title="Seguimiento"
                    onBack={() => navigation.goBack()}
                />
                <View style={styles.container}>
                    {/*         <View style={styles.row}>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => setSelectedChip('Entrega')}>
                            <Chip
                                text="Entrega"
                                icon={<MaterialIcons name="local-shipping" size={16} color={ColorManager.terciary40} />}
                                background={selectedChip === 'Entrega' ? ColorManager.backgroundChipBlueSelected : ColorManager.backgroundChipBlueUnselected}
                                borderColor={selectedChip === 'Entrega' ? (selectedChip === 'Entrega' ? (selectedChip === 'Entrega' ? ColorManager.backgroundChipBlueSelected : ColorManager.chipBlueBorderColor) : ColorManager.chipBlueBorderColor) : ColorManager.chipBlueBorderColor}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity activeOpacity={0.8} onPress={() => setSelectedChip('Retiro')}>
                            <Chip
                                text="Retiro"
                                icon={<MaterialIcons name="shopping-cart" size={16} color={ColorManager.terciary40} />}
                                background={selectedChip === 'Retiro' ? ColorManager.backgroundChipBlueSelected : ColorManager.backgroundChipBlueUnselected}
                                borderColor={selectedChip === 'Retiro' ? ColorManager.backgroundChipBlueSelected : ColorManager.chipBlueBorderColor}
                            />
                        </TouchableOpacity>
                    </View>*/}
                    {selectedChip === 'Entrega' && (
                        <>
                            <TabSelector
                                tabs={['Buscar', 'Guardados']}
                                selectedIndex={selectedIndex}
                                onTabPress={(index) => {
                                    setSelectedIndex(index);
                                    // Si presiona "Guardados" (index 1), obtener los datos
                                    if (index === 1) {
                                        fetchSavedShipments();
                                    }
                                }}
                            />
                            {selectedIndex === 0 && (
                                <View style={{paddingVertical: 24, width: '100%'}}>
                                    <TouchableOpacity activeOpacity={0.8} onPress={() => setModalVisible(true)}>
                                        <InfoSnackbarAlert
                                            icon="info"
                                            iconColor='#0D1645'
                                            textColor='#0D1645'
                                            backgroundColor='#E4F2FF'
                                            text="¿Dónde encontrar mi código?"
                                        />
                                    </TouchableOpacity>
                                    <TrackingModalInfo visible={modalVisible} onClose={() => setModalVisible(false)}/>

                                    <TextInput
                                        value={trackingCode}
                                        onChangeText={(text) => {
                                            setTrackingCode(text);
                                        }}
                                        leadingIcon="search"
                                        label="Código de seguimiento"
                                        placeholder="Código de seguimiento"
                                        style={{marginTop: 16}}
                                    />

                                    {trackingResult && trackingResult.historial && Array.isArray(trackingResult.historial) && (
                                        <Text style={styles.searchTrackingText}>RESULTADO DE BÚSQUEDA</Text>
                                    )}

                                    {/* Mostrar el historial cuando hay resultado exitoso */}
                                    {trackingResult && trackingResult.historial && Array.isArray(trackingResult.historial) && trackingResult.historial.length > 0 && (
                                        <>
                                            <View style={{marginTop: 16, width: '100%'}}>
                                                <CardTracking
                                                    trackingNumber={trackingCode}
                                                    dateTracking={trackingResult.historial[0]?.FechaDate ? new Date(trackingResult.historial[0].FechaDate) : new Date()}
                                                    reference=""
                                                    nameReciver=""
                                                    onShowDetail={() => {
                                                        const createdAt = trackingResult?.historial?.[0]?.Fecha || '';
                                                        router.push({
                                                            pathname: '/tracking/details',
                                                            params: { code: trackingCode, createdAt }
                                                        });
                                                    }}
                                                    isSaved={savedShipments?.some((s:any) => (s._codigoSeguimiento || '').trim() === (trackingCode || '').trim())}
                                                    onBookmarkSave={async () => {
                                                        try {
                                                            if (!trackingCode) return;
                                                            const today = new Date();
                                                            const dd = String(today.getDate()).padStart(2, '0');
                                                            const mm = String(today.getMonth() + 1).padStart(2, '0');
                                                            const yyyy = String(today.getFullYear());
                                                            const date = `${dd}/${mm}/${yyyy}`;
                                                            const res = await saveTracking({ alias: trackingCode, trackingNumber: trackingCode, date });
                                                            if (res?.ok) {
                                                                showSnackbar('Seguimiento guardado');
                                                            } else {
                                                                showSnackbar('No se pudo guardar el seguimiento');
                                                            }
                                                        } catch (e) {
                                                            console.error('save tracking error', e);
                                                            showSnackbar('Ocurrió un error al guardar');
                                                        }
                                                    }}
                                                    onBookmarkDelete={async () => {
                                                        try {
                                                            if (!trackingCode) return;
                                                            const r = await deleteSavedShipment(trackingCode);
                                                            if (r && (r.status === 200 || r.status === 201 || r.status === 204)) {
                                                                showSnackbar('Seguimiento eliminado');
                                                            } else {
                                                                showSnackbar('No se pudo eliminar el seguimiento');
                                                            }
                                                        } catch (e) {
                                                            console.error('delete tracking error', e);
                                                            showSnackbar('Ocurrió un error al eliminar');
                                                        }
                                                    }}
                                                    bookmarkDisabled={loading}
                                                />
                                            </View>
                                        </>
                                    )}

                                    {/* Mostrar mensaje cuando no hay resultados */}
                                    {trackingResult && (!trackingResult.historial || !Array.isArray(trackingResult.historial) || trackingResult.historial.length === 0) && (
                                        <View style={{paddingVertical: 16, width: '100%'}}>
                                            <InfoSnackbarAlert
                                                icon="error"
                                                text="No se encontraron resultados para esta búsqueda. Verifica el código ingresado."
                                                backgroundColor={ColorManager.error90Merken}
                                                textColor={ColorManager.error10Merken}
                                                iconColor={ColorManager.error10Merken}
                                                fullWidth={true}
                                            />
                                        </View>
                                    )}
                                </View>
                            )}
                            {selectedIndex === 1 && (
                                <View style={{paddingVertical: 21, width: '100%', flex: 1}}>
                                    {savedShipments.length > 0 ? (
                                        <ScrollView
                                            showsVerticalScrollIndicator={false}
                                            contentContainerStyle={{paddingBottom: 100}}
                                            refreshControl={
                                                <RefreshControl
                                                    refreshing={shipmentsLoading}
                                                    onRefresh={refreshSavedShipments}
                                                    tintColor={ColorManager.primary}
                                                    colors={[ColorManager.primary]}
                                                />
                                            }
                                        >
                                            {savedShipments.map((shipment, index) => (
                                                <View key={shipment._uuid || index} style={{paddingBottom: 8}}>
                                                    <CardSimple
                                                        text={shipment._descripcion || 'Sin descripción'}
                                                        date={shipment._fecha || 'Sin fecha'}
                                                        trackingNumber={shipment._codigoSeguimiento || 'Sin código'}
                                                        onShowDetail={() => {
                                                            const code = (shipment._codigoSeguimiento || '').trim();
                                                            const createdAt = shipment._fecha || '';
                                                            if (!code) return;
                                                            router.push({
                                                                pathname: '/tracking/details',
                                                                params: { code, createdAt },
                                                            });
                                                        }}
                                                    />
                                                </View>
                                            ))}
                                        </ScrollView>
                                    ) : (
                                        !shipmentsLoading && (
                                            <View style={{alignItems: 'center', paddingVertical: 32}}>
                                                <Text style={{fontSize: 16, color: ColorManager.textQuaternary}}>
                                                    No tienes envíos guardados
                                                </Text>
                                            </View>
                                        )
                                    )}
                                </View>
                            )}
                        </>
                    )}

                    {/* Retiro */}

                    {selectedChip === 'Retiro' && (
                        <View style={[{paddingVertical: 24, width: '100%'}, styles.retiroContainer]}>
                            <Text style={styles.retiroText}>Selecciona un retiro para ver el detalle</Text>

                            <View style={{marginTop: 24, width: '100%'}}>
                                <TrackingModalDelivered
                                    createdAt='12/06/2024'
                                    dateShipped='15/06/2024'
                                />
                            </View>
                        </View>
                    )}

                </View>
                {selectedChip === 'Entrega' && selectedIndex === 0 && (
                    <View style={styles.fixedButtonContainer}>
                        <Button
                            text={loading ? "Buscando..." : "Buscar"}
                            onPress={() => {
                                searchTracking(trackingCode);
                            }}
                            iconName="search"
                            disabled={trackingCode.length < 3 || loading}
                        />
                    </View>
                )}
            </View>
        </LoadingContainer>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'flex-start',
        backgroundColor: '#fff',
        paddingHorizontal: 16,
    },
    fixedButtonContainer: {
        position: 'absolute',
        bottom: 12,
        left: 0,
        right: 0,
        padding: 16,
        backgroundColor: '#fff',
        elevation: 5,
    },
    row: {
        flexDirection: 'row',
        gap: 12,
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    subtitle: {
        fontSize: 16,
        color: '#666',
    },
    retiroText: {
        color: ColorManager.secondary20,
        fontSize: 16,
        lineHeight: 21,
        letterSpacing: 0.1,
        fontFamily: 'Roboto_500Medium',
    },
    retiroContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    searchTrackingText: {
        marginTop: 16,
        fontSize: 12,
        fontWeight: '500',
        color: ColorManager.textPrimary
    }
});

export default TrackingScreen;