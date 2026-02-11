import useTrackingsStore from '@/stores/tracking/trackings';
import { Stack } from 'expo-router';
import React, { createContext, useCallback, useState } from 'react';
import { useSnackbar } from '@/hooks/useSnackbar';

// Contexto para el tab seleccionado
export const ShippingTabContext = createContext({
    selectedIndex: 0,
    setSelectedIndex: (_idx: number) => { },
});

// Contexto para el estado específico de la vista (mover lógica de la pantalla al layout)
export const ShippingViewContext = createContext({
    modalVisible: false,
    setModalVisible: (_v: boolean) => {},
    trackingCode: '',
    setTrackingCode: (_s: string) => {},
    selectedChip: 'Entrega' as 'Entrega' | 'Retiro',
    setSelectedChip: (_s: 'Entrega' | 'Retiro') => {},
    searchTracking: async (_code?: string): Promise<{ status: number; json: any } | undefined> => undefined,
    deleteSavedShipment: async (_code: string): Promise<{ status: number; json: any } | undefined> => undefined,
    saveTracking: async (_payload: any): Promise<{ ok: boolean; status: number; data: any } | undefined> => undefined,
    loading: false,
    trackingResult: null as any,
    savedShipments: [] as any[],
    fetchSavedShipments: async (): Promise<void> => {},
    refreshSavedShipments: async (): Promise<void> => {},
    shipmentsLoading: false,
});

// Contexto para mostrar snackbars desde componentes hijos del layout
export const ShippingSnackbarContext = createContext({
    showSnackbar: (_message: string, _duration?: number) => { },
    hideSnackbar: () => { },
    onSummaryPress: () => { },
});

export default function ShippingHistoryLayout({ children }: { children: React.ReactNode }) {
    const { showSnackbar, hideSnackbar } = useSnackbar();
    const [selectedIndex, setSelectedIndex] = useState(0);

    // Mover la lógica de la vista aquí
    const [modalVisible, setModalVisible] = useState(false);
    const [trackingCode, _setTrackingCode] = useState('');
    const [selectedChip, setSelectedChip] = useState<'Entrega' | 'Retiro'>('Entrega');
    const [loading, setLoading] = useState(false);
    const [trackingResult, setTrackingResult] = useState<any>(null);

    const setTrackingCode = useCallback((code: string) => {
        _setTrackingCode(code);
        if (trackingResult) {
            setTrackingResult(null);
        }
    }, [trackingResult]);

    // Tracking store (centralizado)
    const {
        items: savedShipments,
        isLoading: shipmentsLoading,
        shouldRefetch,
        fetchTrackings,
        deleteTracking: deleteTrackingFromStore,
        saveTracking: saveTrackingFromStore,
        getDetailTracking,
    } = useTrackingsStore();

    const searchTracking = useCallback(async (code?: string) => {
        try {
            setLoading(true);
            setTrackingResult(null);

            const query = code ?? trackingCode;
            if (!query) {
                console.log('No tracking code provided');
                return;
            }

            // Aseguramos que el código consultado quede reflejado en el estado compartido,
            // para que al volver desde Detalles la pantalla de Búsqueda muestre el código.
            setTrackingCode(query);

            const json = await getDetailTracking(query);
            // Guardar el resultado para mostrarlo
            setTrackingResult(json);

            return { status: 200, json };
        } catch (e) {
            console.error('searchTracking error:', e);
            throw e;
        } finally {
            setLoading(false);
        }
    }, [trackingCode, getDetailTracking]);

    const fetchSavedShipments = async () => {
        try {
            // Verificar si necesita hacer refetch (cache válido por 5 minutos)
            if (!shouldRefetch()) {
                console.log('Using cached trackings data');
                return;
            }
            await fetchTrackings();
        } catch (e) {
            console.error('fetchSavedShipments error:', e);
        }
    };

    // Eliminar un envío guardado usando el servicio DELETE
    const deleteSavedShipment = async (code: string) => {
        try {
            if (!code) {
                console.log('No tracking code provided to delete');
                return;
            }
            const res = await deleteTrackingFromStore(code);
            if (res.ok) {
                // Ya se refresca internamente, pero devolvemos un shape compatible
                return { status: res.status, json: res.data };
            }
            return { status: res.status, json: res.data };
        } catch (e) {
            console.error('deleteSavedShipment error:', e);
            throw e;
        }
    };

    const refreshSavedShipments = async () => {
        try {
            await fetchTrackings({ force: true });
        } catch (e) {
            console.error('refreshSavedShipments error:', e);
        }
    };

    const onSummaryPress = useCallback(() => {
        console.log('resumen del envio');
    }, []);

    return (
        <ShippingTabContext.Provider value={{ selectedIndex, setSelectedIndex }}>
            <ShippingViewContext.Provider value={{ modalVisible, setModalVisible, trackingCode, setTrackingCode, selectedChip, setSelectedChip, searchTracking, deleteSavedShipment, saveTracking: saveTrackingFromStore, loading, trackingResult, savedShipments, fetchSavedShipments, refreshSavedShipments, shipmentsLoading }}>
                <ShippingSnackbarContext.Provider value={{ showSnackbar, hideSnackbar, onSummaryPress }}>
                    <Stack screenOptions={{ headerShown: false }}>
                        {children}
                    </Stack>
                </ShippingSnackbarContext.Provider>
            </ShippingViewContext.Provider>
        </ShippingTabContext.Provider>
    );
}