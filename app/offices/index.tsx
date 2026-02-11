import LoadingContainer from "@/components/ui/molecules/loadingContainer";
import React, { useRef, useState} from 'react';
import {Dimensions, Platform, Text, TouchableOpacity, View, StyleSheet, Animated, Image} from "react-native";
import {GestureHandlerRootView, ScrollView} from "react-native-gesture-handler";
import {TextInput} from "@/components/ui/atoms/MerkenInput";
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {Office} from "@/stores/offices/offices";
import OfficeCard from "@/app/offices/components/officeCard";
import {MaterialCommunityIcons, MaterialIcons} from "@expo/vector-icons";
import {ColorManager} from "@/constants/ColorManager";
import MapView, {Marker, PROVIDER_GOOGLE, Region} from "react-native-maps";
import Button from "@/components/ui/atoms/button";
interface OfficeProps {
    offices: Office[],
    commune?: string,
    setCommune: (text: string) => void,
    filterOffice: Office[],
    loading: boolean,
    selectedOffice?: Office | null,
    setSelectedOffice: (office: Office | null | undefined) => void,
    // Lógica movida al _layout
    isMapReady: boolean,
    initialRegion: Region | null,
    markers: { latitude: number; longitude: number; title: string; isOffice: boolean }[],
    setCurrentRegion: (region: Region) => void,
    openNavigationForSelected: () => Promise<void>,
    handleReservePress: () => Promise<void>,
}
interface MarkerData {
    latitude: number;
    longitude: number;
    title: string;
    isOffice: boolean;
}
const OfficesScreen = ({
                           offices,
                           loading,
                           commune,
                           setCommune,
                           filterOffice,
                           selectedOffice,
                           setSelectedOffice,
                           // from _layout
                           isMapReady,
                           initialRegion,
                           markers,
                           setCurrentRegion,
                           openNavigationForSelected,
                           handleReservePress,
                       }: OfficeProps) => {
    // Estado del mapa, marcadores y región inicial provienen del _layout
    // Ref del mapa para controlar los movimientos
    const mapRef = useRef<MapView | null>(null);
    const insets = useSafeAreaInsets();
    const {width: screenWidth, height: screenHeight} = Dimensions.get('window');
    // Altura animada para la tarjeta inferior: 30% -> 60% al hacer scroll
    const cardHeight = React.useRef(new Animated.Value(Dimensions.get('window').height * 0.3)).current;
    const [isExpanded, setIsExpanded] = useState(false);
    // Determina si la sucursal seleccionada es una AGENCIA para ocultar el botón "Reservar"
    const isAgency = React.useMemo(() => {
        const tipo = selectedOffice?.tipoSucursal?.toString()?.trim()?.toUpperCase() || '';
        const nombre = selectedOffice?.nombre?.toString()?.toUpperCase() || '';
        const byTipo = tipo === 'AGENCIA' || tipo === 'AGENCIA ORIGEN';
        const byFlag = selectedOffice?.agenciaOrigen === true;
        const byNombre = nombre.startsWith('AGENCIA ');
        return Boolean(byTipo || byFlag || byNombre);
    }, [selectedOffice]);
    // Lógica de navegación y reserva es provista por _layout via props
    const expandCard = React.useCallback(() => {
        if (isExpanded) return;
        setIsExpanded(true);
        Animated.timing(cardHeight, {
            toValue: screenHeight * 0.5,
            duration: 250,
            useNativeDriver: false,
        }).start();
    }, [cardHeight, isExpanded, screenHeight]);
    const collapseCard = React.useCallback(() => {
        if (!isExpanded) return;
        setIsExpanded(false);
        Animated.timing(cardHeight, {
            toValue: screenHeight * 0.3,
            duration: 250,
            useNativeDriver: false,
        }).start();
    }, [cardHeight, isExpanded, screenHeight]);
    // Efectos de ubicación y construcción de marcadores se manejan en _layout
    // Eliminado el temporizador previo: el mapa ahora se muestra cuando initialRegion esté lista
    // Referencia del mapa para animar movimientos al presionar marcadores o ítems de la lista
    // (declarada arriba para que esté disponible en efectos tempranos)
    const handleMarkerPress = (marker: MarkerData) => {
        // Guardar contra coordenadas inválidas que pueden crashear MapView
        if (!Number.isFinite(marker.latitude) || !Number.isFinite(marker.longitude)) return;
        // Animar el mapa hacia el marcador
        mapRef.current?.animateToRegion({
            latitude: marker.latitude,
            longitude: marker.longitude,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
        }, 500);
        // Mantener selección de oficina para mostrar panel de detalles
        setSelectedOffice(offices.find(office => office.nombre === marker.title) || null);
    };
    const animateToOfficeSafe = (office: Office) => {
        const normalizeNum = (val: any) => {
            if (val === null || val === undefined) return NaN;
            const str = String(val).trim();
            if (!str) return NaN;
            const normalized = str.replace(',', '.');
            const num = parseFloat(normalized);
            return Number.isFinite(num) ? num : NaN;
        };
        const lat = normalizeNum(office.latitud);
        const lon = normalizeNum(office.longitud);
        if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
        mapRef.current?.animateToRegion({
            latitude: lat,
            longitude: lon,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
        }, 500);
    };
    const memoizedMap = React.useMemo(() => {
        if (!isMapReady || !initialRegion) {
            return (
                <View style={styles.mapLoadingContainer}>
                    <Text>Cargando mapa...</Text>
                </View>
            );
        }
        return <MapView
            ref={mapRef}
            style={styles.map}
            // En iOS (especialmente en Expo Go) Google Maps no está disponible por defecto.
            // Usar Google solo en Android evita un mapa en blanco en iOS.
            provider={Platform.OS === 'android' ? PROVIDER_GOOGLE : undefined}
            // Usar initialRegion para que la región inicial sea la ubicación del usuario
            // y no controlar el mapa de forma estricta
            initialRegion={initialRegion}
            // En Android podemos usar initialCamera con zoom nativo (12)
            //initialCamera={}
            onRegionChangeComplete={(region, details) => {
                // console.log('[MapView] onRegionChangeComplete', region, details);
                setCurrentRegion(region);
            }}
            showsUserLocation={true}
            showsCompass
            toolbarEnabled
        >
            {markers.map((m) => (
                <Marker
                    key={`${m.latitude}-${m.longitude}-${m.title}`}
                    coordinate={{latitude: m.latitude, longitude: m.longitude}}
                    onPress={() => {
                        handleMarkerPress(m);
                    }}
                    tracksViewChanges={false}
                    anchor={{x: 0.5, y: 1}}
                >
                    <Image
                        source={m.isOffice
                            ? require("@/assets/images/red-pin.png")
                            : require("@/assets/images/white-pin.png")}
                        style={{width: 40, height: 40}}
                        resizeMode="contain"
                    />
                </Marker>
            ))}
        </MapView>
    }, [isMapReady, markers, initialRegion]);
    return (
        <LoadingContainer loading={loading}>
            <GestureHandlerRootView style={styles.flex1}>
                <View style={[styles.screenContainer, {paddingBottom: insets.bottom}]}>
                    <View style={styles.mapWrapper}>
                        {memoizedMap}
                        <Animated.View style={[
                            styles.cardContainer,
                            {
                                height: cardHeight,
                                width: screenWidth * 0.94,
                                bottom: screenHeight * 0.05,
                                left: screenWidth * 0.03,
                            }
                        ]}
                            /* dynamic height comes from animated style below */
                        >
                            {selectedOffice ?
                                <View style={styles.flex1}>
                                    <View style={styles.headerRow}>
                                        <TouchableOpacity onPress={() => {
                                            collapseCard();
                                            setSelectedOffice(null)
                                        }}>
                                            <MaterialIcons name={"arrow-back"} size={24} color={"#696969"}/>
                                        </TouchableOpacity>
                                        <Text
                                            numberOfLines={2}
                                            style={styles.title}>
                                            {selectedOffice.nombre}
                                        </Text>
                                        <View style={styles.trailingSpacer}/>
                                    </View>
                                    <View style={styles.divider}/>
                                    <ScrollView
                                        style={styles.flex1}
                                        contentContainerStyle={styles.scrollContent}
                                        scrollEventThrottle={16}
                                        onScroll={(e) => {
                                            const y = e.nativeEvent.contentOffset.y;
                                            if (y > 5) {
                                                expandCard();
                                            } else if (y <= -5) {
                                                collapseCard();
                                            }
                                        }}
                                        showsVerticalScrollIndicator={true}
                                        nestedScrollEnabled
                                    >
                                        <View style={styles.rowNoWrap}>
                                            <View style={styles.rowLeft30}>
                                                <MaterialCommunityIcons name={"map-marker"} size={14}
                                                                        color={"#696969"}/>
                                                <Text style={styles.infoTextLabel}>
                                                    {" "}DIRECCIÓN:
                                                </Text>
                                            </View>
                                            <View style={styles.rowRight70}>
                                                <Text style={styles.infoText}>
                                                    {selectedOffice.calle} {selectedOffice.numeracion}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={styles.dividerInset}/>
                                        <View style={styles.rowSpaceBetween}>
                                            <View style={styles.row}>
                                                <MaterialIcons name={"timer"} size={14} color={"#696969"}/>
                                                <Text style={styles.infoTextLabel}>
                                                    {" "}HORARIO:{" "}
                                                </Text>
                                            </View>
                                            <View style={styles.rowRight70}>
                                                <Text style={styles.infoText}>
                                                    {selectedOffice.horarioSemanaAM}
                                                </Text>
                                                <Text style={styles.infoText}>
                                                    {selectedOffice.horarioSemanaPM}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={styles.dividerInset}/>
                                        <View style={styles.rowSpaceBetween}>
                                            <View style={styles.row}>
                                                <MaterialCommunityIcons name={"store"} size={14} color={"#696969"}/>
                                                <Text style={styles.infoTextLabel}>
                                                    {" "}SERVICIOS:{" "}
                                                </Text>
                                            </View>
                                            <View style={styles.rowRight70}>
                                                {selectedOffice.retiroPaquetes == "SI" &&
                                                    <View style={styles.serviceRow}>
                                                        <Text style={styles.infoText}>
                                                            Retiro de paquetes y documentos
                                                        </Text>
                                                        <MaterialIcons name={"check"} size={14}
                                                                       color={ColorManager.custom240}/>
                                                    </View>
                                                }
                                                {selectedOffice.envioPaquetes == "SI" &&
                                                    <View style={styles.serviceRow}>
                                                        <Text style={styles.infoText}>
                                                            Envío de paquetes y documentos
                                                        </Text>
                                                        <MaterialIcons name={"check"} size={14}
                                                                       color={ColorManager.custom240}/>
                                                    </View>
                                                }
                                                {selectedOffice.girosInternacionalesMoneygram == "SI" &&
                                                    <View style={styles.serviceRow}>
                                                        <Text style={styles.infoText}>
                                                            Giros Internacionales
                                                        </Text>
                                                        <MaterialIcons name={"check"} size={14}
                                                                       color={ColorManager.custom240}/>
                                                    </View>
                                                }
                                                {selectedOffice.casilla == "SI" &&
                                                    <View style={styles.serviceRow}>
                                                        <Text style={styles.infoText}>
                                                            Casillas postales
                                                        </Text>
                                                        <MaterialIcons name={"check"} size={14}
                                                                       color={ColorManager.custom240}/>
                                                    </View>
                                                }
                                                {selectedOffice.pagoDestino == "SI" &&
                                                    <View style={styles.serviceRow}>
                                                        <Text style={styles.infoText}>
                                                            Pago en destino
                                                        </Text>
                                                        <MaterialIcons name={"check"} size={14}
                                                                       color={ColorManager.custom240}/>
                                                    </View>
                                                }
                                                {selectedOffice.permiteDevolucion &&
                                                    <View style={styles.serviceRow}>
                                                        <Text style={styles.infoText}>
                                                            Devolución
                                                        </Text>
                                                        <MaterialIcons name={"check"} size={14}
                                                                       color={ColorManager.custom240}/>
                                                    </View>
                                                }
                                            </View>
                                        </View>
                                        <View style={styles.dividerInset}/>
                                        <View style={styles.actionsContainer}>
                                            {selectedOffice?.permitePreAdmision && !isAgency && (
                                                <View style={styles.reserveButtonWrapper}>
                                                    <Button variant={"outlined"} title={"Reservar"} onPress={handleReservePress}/>
                                                </View>
                                            )}
                                            <Button iconPosition={"right"} icon={"navigate"}
                                                    title={"Iniciar Navegación"} onPress={openNavigationForSelected}/>
                                        </View>
                                    </ScrollView>
                                </View>
                                :
                                <>
                                    <TextInput
                                        label="Comuna"
                                        placeholder="Ingrese la comuna"
                                        leadingIcon="search"
                                        value={commune ? commune : ''}
                                        onChangeText={setCommune}
                                    />
                                    <ScrollView
                                        style={styles.listScroll}
                                    >
                                        {
                                            filterOffice.length > 0 ? filterOffice.map((office: Office) => (
                                                    <OfficeCard key={office.uuid || office.codSucursal || office.id}
                                                                name={office.nombre}
                                                                address={`${office.calle} ${office.numeracion}`}
                                                                onPress={() => {
                                                                    animateToOfficeSafe(office);
                                                                    setSelectedOffice(office);
                                                                }}/>
                                                )) :
                                                <Text style={styles.emptyText}>Busca por comuna para mostrar las
                                                    sucursales disponibles</Text>
                                        }
                                    </ScrollView>
                                </>}
                        </Animated.View>
                    </View>
                </View>
            </GestureHandlerRootView>
        </LoadingContainer>
    )
}
export default OfficesScreen;
const styles = StyleSheet.create({
    flex1: {flex: 1},
    screenContainer: {flex: 1, backgroundColor: '#fff'},
    mapWrapper: {flex: 1, backgroundColor: '#f0f0f0'},
    mapLoadingContainer: {flex: 1, backgroundColor: '#f0f0f0', justifyContent: 'center', alignItems: 'center'},
    map: {flex: 1},
    cardContainer: {
        backgroundColor: 'white',
        position: 'absolute',
        zIndex: 1000,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: {width: 0, height: 2},
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        borderRadius: 8,
        padding: 8,
        overflow: 'hidden'
    },
    headerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        alignItems: 'center',
        paddingVertical: 4
    },
    title: {
        textAlign: 'center',
        fontFamily: 'Roboto_500Medium',
        color: ColorManager.primary,
        letterSpacing: 0.25,
        maxWidth: '80%'
    },
    trailingSpacer: {width: 24},
    divider: {height: 1, backgroundColor: ColorManager.secondary80, marginVertical: 8},
    dividerInset: {height: 1, backgroundColor: ColorManager.secondary80, marginVertical: 8, marginHorizontal: '25%'},
    scrollContent: {padding: 8, paddingBottom: 16},
    rowNoWrap: {flexDirection: 'column', flexWrap: 'nowrap'},
    rowLeft30: {flexDirection: 'row', width: '30%'},
    rowRight70: {alignItems: 'flex-start', width: '100%', marginTop: 4, marginHorizontal: 16},
    rowSpaceBetween: {flexDirection: 'column', justifyContent: 'space-between', alignItems: 'flex-start'},
    row: {flexDirection: 'row'},
    infoTextLabel: {fontFamily: 'Roboto_400Regular', color: '#696969', fontSize: 14, letterSpacing: 0.1},
    infoText: {textAlign: 'left', fontFamily: 'Roboto_400Regular', color: '#696969', fontSize: 14, letterSpacing: 0.1},
    serviceRow: {flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingEnd: 16},
    actionsContainer: {height: 'auto', justifyContent: 'space-between'},
    reserveButtonWrapper: {marginBottom: 8, marginVertical: 8},
    listScroll: {width: '100%', height: 'auto', alignContent: 'center'},
    emptyText: {textAlign: 'center', fontSize: 16, fontWeight: '600', marginTop: 16},
})