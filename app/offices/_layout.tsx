import React, {useEffect, useState} from "react";
import OfficesScreen from "@/app/offices/index";
import useOfficesStore, {Office} from "@/stores/offices/offices";
import {Alert, Linking, Platform} from "react-native";
import * as Location from 'expo-location';
import type {Region} from "react-native-maps";

type MarkerData = {
    latitude: number;
    longitude: number;
    title: string;
    isOffice: boolean;
};

const OfficesLayout = () =>{
// Obtener oficinas
    const { offices, loading, error, getOffices, clearOffices } = useOfficesStore();
    useEffect(()=>{
        getOffices();
    },[])

    const [commune, setCommune] = useState('');
    const [selectedOffice, setSelectedOffice] = useState<Office | null | undefined>(null);
    const [filterOffice, setFilterOffice] = React.useState<Office[]>([]);

    // Estado del mapa y marcadores
    const [isMapReady, setIsMapReady] = useState(false);
    const [initialRegion, setInitialRegion] = useState<Region | null>(null);
    const [currentRegion, setCurrentRegion] = useState<Region | null>(null);

    const isMarkerInRegion = (latitude: number, longitude: number, region: Region) => {
        const padding = 0.1; // Aumentado ligeramente para iOS
        const latMin = region.latitude - (region.latitudeDelta / 2) * (1 + padding);
        const latMax = region.latitude + (region.latitudeDelta / 2) * (1 + padding);
        const lonMin = region.longitude - (region.longitudeDelta / 2) * (1 + padding);
        const lonMax = region.longitude + (region.longitudeDelta / 2) * (1 + padding);

        const result = (
            latitude >= latMin &&
            latitude <= latMax &&
            longitude >= lonMin &&
            longitude <= lonMax
        );
        // console.log(`[isMarkerInRegion] ${latitude},${longitude} in region? ${result}`);
        return result;
    };

    // Debounce filter to avoid freezing UI on each keystroke
    useEffect(() => {
        const handler = setTimeout(() => {
            if (commune && commune.trim().length >= 3) {
                const lower = commune.toLowerCase();
                const filtered = offices.filter((office) =>
                    office.comuna?.toLowerCase().includes(lower)
                );
                setFilterOffice(filtered);
            } else {
                setFilterOffice([]);
            }
        }, 250);

        return () => clearTimeout(handler);
    }, [commune, offices]);

    // Debug (optional)
    // useEffect(() => {
    //     console.log('Offices loaded:', offices.length)
    // }, [offices]);

    // Permisos de ubicación y región inicial
    useEffect(() => {
        (async () => {
            try {
                const {status} = await Location.requestForegroundPermissionsAsync();
                if (status === 'granted') {
                    const position = await Location.getCurrentPositionAsync({});
                    const {latitude, longitude} = position.coords;
                    setInitialRegion({
                        latitude,
                        longitude,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                    });
                    setCurrentRegion({
                        latitude,
                        longitude,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                    });
                } else {
                    // Fallback a Santiago, Chile
                    const fallback = {
                        latitude: -33.4489,
                        longitude: -70.6693,
                        latitudeDelta: 0.05,
                        longitudeDelta: 0.05,
                    };
                    setInitialRegion(fallback);
                    setCurrentRegion(fallback);
                }
            } catch (e) {
                // Fallback a Santiago en caso de error
                const fallback = {
                    latitude: -33.4489,
                    longitude: -70.6693,
                    latitudeDelta: 0.05,
                    longitudeDelta: 0.05,
                };
                setInitialRegion(fallback);
                setCurrentRegion(fallback);
            } finally {
                setIsMapReady(true);
            }
        })();
    }, []);

    // Construcción de marcadores desde offices
    const markers = React.useMemo(() => {
        // console.log('[Markers] Computing markers. currentRegion:', currentRegion);
        const normalize = (val: any) => {
            if (val === null || val === undefined) return NaN;
            const str = String(val).trim();
            if (!str) return NaN;
            const normalized = str.replace(',', '.');
            const num = parseFloat(normalized);
            return Number.isFinite(num) ? num : NaN;
        };

        const allMarkers = offices
            .map((office: Office) => {
                const latitude = normalize(office.latitud);
                const longitude = normalize(office.longitud);
                return {
                    latitude,
                    longitude,
                    title: office.nombre,
                    isOffice: office.tipoSucursal === 'SUCURSAL',
                } as MarkerData;
            })
            .filter(m => Number.isFinite(m.latitude) && Number.isFinite(m.longitude));

        if (!currentRegion) return allMarkers;

        return allMarkers.filter(m => isMarkerInRegion(m.latitude, m.longitude, currentRegion));
    }, [offices, currentRegion]);

    // Abrir navegación hacia la sucursal seleccionada
    const openNavigationForSelected = React.useCallback(async () => {
        try {
            if (!selectedOffice) {
                Alert?.alert?.('Sin sucursal', 'Selecciona una sucursal para iniciar la navegación');
                return;
            }

            const lat = parseFloat(selectedOffice.latitud as any);
            const lon = parseFloat(selectedOffice.longitud as any);
            const hasCoords = !Number.isNaN(lat) && !Number.isNaN(lon);

            const label = `${selectedOffice.nombre ?? 'Destino'} - ${selectedOffice.calle ?? ''} ${selectedOffice.numeracion ?? ''}`.trim();
            const address = `${selectedOffice.calle ?? ''} ${selectedOffice.numeracion ?? ''}, ${selectedOffice.comuna ?? ''}, Chile`;
            const encodedLabel = encodeURIComponent(label);
            const encodedAddress = encodeURIComponent(address);

            let url = '';
            if (Platform.OS === 'ios') {
                if (hasCoords) url = `http://maps.apple.com/?daddr=${lat},${lon}&q=${encodedLabel}`;
                else url = `http://maps.apple.com/?daddr=${encodedAddress}&q=${encodedLabel}`;
            } else {
                if (hasCoords) url = `geo:0,0?q=${lat},${lon}(${encodedLabel})`;
                else url = `geo:0,0?q=${encodedAddress}`;
            }

            const canOpen = await Linking.canOpenURL(url);
            if (canOpen) {
                await Linking.openURL(url);
                return;
            }

            const gmUrl = hasCoords
                ? `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}&travelmode=driving`
                : `https://www.google.com/maps/dir/?api=1&destination=${encodedAddress}&travelmode=driving`;

            const canOpenWeb = await Linking.canOpenURL(gmUrl);
            if (canOpenWeb) {
                await Linking.openURL(gmUrl);
                return;
            }

            Alert?.alert?.('No se pudo abrir mapas', 'No encontramos una aplicación de mapas para iniciar la navegación.');
        } catch (e) {
            Alert?.alert?.('Error', 'Ocurrió un problema al abrir la navegación.');
        }
    }, [selectedOffice]);

    // Abrir ZeroQ para reservar
    const handleReservePress = React.useCallback(async () => {
        try {
            await new Promise((resolve) => setTimeout(resolve, 300));
            const searchFallback = 'https://zeroq.cl/search?category=correos-de-chile';

            if (!selectedOffice?.nombre) {
                const canOpen = await Linking.canOpenURL(searchFallback);
                if (canOpen) await Linking.openURL(searchFallback);
                else Alert?.alert?.('Sin sucursal', 'Selecciona una sucursal o intenta nuevamente más tarde.');
                return;
            }

            const initialName = String(selectedOffice.nombre);
            const formatter1 = initialName.replace(/SUCURSAL/g, '');
            const formatter2 = formatter1.replace(/AGENCIA/g, '');
            const formatter3 = formatter2.replace(/\s+/g, '-');
            const formatter4 = formatter3.replace(/\./g, '');

            const formattedUpper = formatter4.toUpperCase();

            let url = '';
            if (formattedUpper === '-AVDA-MATTA') {
                url = 'https://zeroq.cl/offices/correos-chile-matta';
            } else {
                url = `https://zeroq.cl/offices/correos-chile${formatter4.toLowerCase()}`;
            }

            const canOpen = await Linking.canOpenURL(url);
            if (canOpen) {
                await Linking.openURL(url);
                return;
            }

            const canOpenFallback = await Linking.canOpenURL(searchFallback);
            if (canOpenFallback) {
                await Linking.openURL(searchFallback);
            } else {
                Alert?.alert?.('No se pudo abrir el enlace', 'Intenta nuevamente más tarde.');
            }
        } catch (error) {
            try {
                const url = 'https://zeroq.cl/search?category=correos-de-chile';
                await Linking.openURL(url);
            } catch (e) {
                Alert?.alert?.('Error', 'No pudimos abrir el sitio de reservas.');
            }
        }
    }, [selectedOffice]);

    return(
        <OfficesScreen
            {...{
                offices,
                loading,
                commune,
                setCommune,
                filterOffice,
                selectedOffice,
                setSelectedOffice,
                isMapReady,
                initialRegion,
                markers,
                setCurrentRegion,
                openNavigationForSelected,
                handleReservePress,
            }}
        />
    )
};

export default OfficesLayout;