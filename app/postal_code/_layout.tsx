import useAuthStore from '@/stores/auth/auth';
import useSavedPostalCodesStore from '@/stores/postal_code/savedPostalCodes';
import useCurrentPostalCodeStore from '@/stores/postal_code/currentPostalCode';
import { getPostalCode } from '@/common/services/postalCode';
import usePredictCommunes from '@/hooks/usePredictCommunes';
import { Stack } from 'expo-router';
import React, { createContext, useEffect, useRef, useState } from 'react';
import { Animated, Dimensions } from 'react-native';

interface Commune {
    id: string;
    nombre: string;
}

interface CommuneResponse {
    communes: any[];
}

interface Address {
    id: number;
    direccion: string;
}

interface AddressResponse {
    address: Address[];
}

type PostalCodeContextValue = {
    selectedIndex: number;
    setSelectedIndex: (v: number) => void;
    comuna: string;
    setComuna: (v: string) => void;
    calle: string;
    setCalle: (v: string) => void;
    numero: string;
    setNumero: (v: string) => void;
    canSearch: boolean;
    searchPostalCode: () => void;
    // Predictor de comunas
    communeSuggestions: Commune[];
    showSuggestions: boolean;
    loadingPrediction: boolean;
    onSelectCommune: (commune: Commune) => void;
    renderHighlightedText: (text: string, query: string) => { beforeMatch: string; match: string; afterMatch: string; hasMatch: boolean } | string;
    // Predictor de calles
    addressSuggestions: Address[];
    showAddressSuggestions: boolean;
    loadingAddressPrediction: boolean;
    onSelectAddress: (address: Address) => void;
    // Búsqueda de código postal
    loadingSearch: boolean;
    postalCodeResult: any;
    // Lógica de habilitación de campos
    isCalleEnabled: boolean;
    isNumeroEnabled: boolean;
    // Postal codes guardados
    postalCodes: any[]; // provenientes de API (legacy)
    localPostalCodes: { alias: string; comuna: string; calle: string; numero: string; cpostal: string }[]; // MMKV local
    loadingPostalCodes: boolean;
    refreshPostalCodes: () => Promise<void>;
    loadingPostalRefresh: boolean;
    setLoadingPostalRefresh: (v: boolean) => void;
    // Loading general por pestaña
    isLoading: boolean;
    // Estado y acciones del modal de alias
    aliasModalOpen: boolean;
    aliasText: string;
    setAliasText: (v: string) => void;
    openAliasModal: () => void;
    closeAliasModal: () => void;
    onConfirmSave: () => void;
    sheetTranslateY: Animated.Value;
    onFavOptions: (params: { idCodPostal: string; alias: string; direccion: string; codPostal: string }) => void;
};

export const PostalCodeContext = createContext<PostalCodeContextValue>({
    selectedIndex: 0,
    setSelectedIndex: () => {},
    comuna: '',
    setComuna: () => {},
    calle: '',
    setCalle: () => {},
    numero: '',
    setNumero: () => {},
    canSearch: false,
    searchPostalCode: () => {},
    // Predictor de comunas
    communeSuggestions: [],
    showSuggestions: false,
    loadingPrediction: false,
    onSelectCommune: () => {},
    renderHighlightedText: () => '',
    // Predictor de calles
    addressSuggestions: [],
    showAddressSuggestions: false,
    loadingAddressPrediction: false,
    onSelectAddress: () => {},
    // Búsqueda de código postal
    loadingSearch: false,
    postalCodeResult: null,
    // Lógica de habilitación de campos
    isCalleEnabled: false,
    isNumeroEnabled: false,
    // Postal codes guardados
    postalCodes: [],
    localPostalCodes: [],
    loadingPostalCodes: false,
    refreshPostalCodes: async () => {},
    loadingPostalRefresh: false,
    setLoadingPostalRefresh: () => {},
    // Loading general
    isLoading: false,
    // Modal alias
    aliasModalOpen: false,
    aliasText: '',
    setAliasText: () => {},
    openAliasModal: () => {},
    closeAliasModal: () => {},
    onConfirmSave: () => {},
    sheetTranslateY: new Animated.Value(0),
    onFavOptions: () => {},
});

export default function PostalCodeLayout({ children }: { children: React.ReactNode }) {
    // Store y auth
    const { token } = useAuthStore();
    const {
        savedPostalCodes,
        setSavedPostalCodes,
        shouldRefetch
    } = useSavedPostalCodesStore();

    // Estados principales
    const [selectedIndex, setSelectedIndex] = useState<number>(0);
    const [postalCodes, setPostalCodes] = useState<any[]>(savedPostalCodes);
    const [loadingPostalCodes, setLoadingPostalCodes] = useState<boolean>(false);
    const [loadingPostalRefresh, setLoadingPostalRefresh] = useState<boolean>(false);
    const [comuna, setComuna] = useState<string>('');
    const [calle, setCalle] = useState<string>('');
    const [numero, setNumero] = useState<string>('');

    // MMKV local (zustand) de códigos postales
    const localPostalCodes = useCurrentPostalCodeStore((s) => s.postalCodes);

    // Estado y animación del modal de alias
    const [aliasModalOpen, setAliasModalOpen] = useState(false);
    const [aliasText, setAliasText] = useState('');
    const sheetTranslateY = useRef(new Animated.Value(Dimensions.get('window').height)).current;

    // Estados para el predictor de comunas
    const { 
        communes: communeSuggestions, 
        loading: loadingPrediction 
    } = usePredictCommunes(comuna);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [skipApiCall, setSkipApiCall] = useState(false);

    // Efecto para controlar la visibilidad de las sugerencias de comunas
    useEffect(() => {
        const upperComuna = comuna.toUpperCase();
        const hasExactMatch = communeSuggestions.some(c => c.nombre.toUpperCase() === upperComuna);
        setShowSuggestions(communeSuggestions.length > 0 && !hasExactMatch && !skipApiCall);
    }, [communeSuggestions, comuna, skipApiCall]);

    // Estados para el predictor de calles
    const [addressSuggestions, setAddressSuggestions] = useState<Address[]>([]);
    const [showAddressSuggestions, setShowAddressSuggestions] = useState(false);
    const [loadingAddressPrediction, setLoadingAddressPrediction] = useState(false);
    const [skipAddressApiCall, setSkipAddressApiCall] = useState(false);

    // Estados para búsqueda de código postal
    const [loadingSearch, setLoadingSearch] = useState(false);
    const [postalCodeResult, setPostalCodeResult] = useState<any>(null);

    const canSearch = comuna.trim().length > 0 && calle.trim().length > 0 && numero.trim().length > 0;

    // Lógica de habilitación progresiva de campos
    const isCalleEnabled = comuna.trim().length > 0;
    const isNumeroEnabled = isCalleEnabled && calle.trim().length > 0;

    // Loading combinado por pestaña actual
    const isLoading = selectedIndex === 1 ? loadingPostalRefresh : loadingSearch;

    // Función para refrescar los códigos postales mostrados desde el store local (pull to refresh)
    const refreshPostalCodes = async () => {
        setLoadingPostalRefresh(true);
        try {
            // Leemos los códigos guardados localmente en MMKV a través del store de Zustand
            const localList = useCurrentPostalCodeStore.getState().getPostalCodes();
            // Sincronizamos el estado interno para reflejar inmediatamente cualquier cambio
            setPostalCodes(localList as any[]);
        } catch (error) {
            // En caso de error, dejamos la lista como está
        } finally {
            setLoadingPostalRefresh(false);
        }
    };

    // Efecto para cargar códigos postales guardados cuando se selecciona la pestaña "Guardados"
    useEffect(() => {
        if (selectedIndex === 1) {
            // Si el store está vacío o los datos están expirados, consulta la API
            if (!savedPostalCodes || savedPostalCodes.length === 0 || shouldRefetch()) {
                setLoadingPostalCodes(true);
                fetch(`${process.env.EXPO_PUBLIC_API_URL}/postal-code`, {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    }
                })
                .then(res => res.ok ? res.json() : [])
                .then(data => {
                    setSavedPostalCodes(Array.isArray(data) ? data : []);
                    setPostalCodes(Array.isArray(data) ? data : []);
                })
                .catch(() => {
                    setSavedPostalCodes([]);
                    setPostalCodes([]);
                })
                .finally(() => setLoadingPostalCodes(false));
            } else {
                // Si hay datos válidos en el store, usarlos
                setPostalCodes(savedPostalCodes);
            }
        }
    }, [selectedIndex, savedPostalCodes, token]);

    const searchPostalCode = async () => {
        if (!canSearch) return;

        setLoadingSearch(true);
        setPostalCodeResult(null);

        try {
            const data = await getPostalCode(comuna, calle, numero);
            setPostalCodeResult(data);
        } catch (error) {
            console.error('Error searching postal code:', error);
            setPostalCodeResult({ error: 'Error de conexión', details: String(error) });
        } finally {
            setLoadingSearch(false);
        }
    };

    // Efecto de debounce para la predicción de direcciones
    useEffect(() => {
        if (skipAddressApiCall) {
            setSkipAddressApiCall(false);
            return;
        }

        const timeoutId = setTimeout(() => {
            predictAddresses(comuna, calle);
        }, 300);

        return () => clearTimeout(timeoutId);
    }, [comuna, calle]);

    // Función para seleccionar una comuna
    const onSelectCommune = (selectedCommune: Commune) => {
        // Marcamos que no queremos hacer llamada API en el próximo efecto (aunque el hook ya lo maneja, mantenemos el skip para UI si fuera necesario)
        setSkipApiCall(true);
        // Finalmente actualizamos el valor
        setComuna(selectedCommune.nombre.toUpperCase());
    };

    // Función para predecir direcciones/calles
    const predictAddresses = async (comunaText: string, calleText: string) => {
        if (!comunaText || calleText.length < 2) {
            setAddressSuggestions([]);
            setShowAddressSuggestions(false);
            return;
        }

        setLoadingAddressPrediction(true);
        try {
            const upperComuna = comunaText.toUpperCase();
            const upperCalle = calleText.toUpperCase();
            const response = await fetch(`https://dev-mwmicartero.correos.cl/address/predict/addresses/${upperComuna}/${upperCalle}`);
            
            if (response.ok) {
                const data: AddressResponse = await response.json();
                const suggestions = data.address || [];
                
                // Si hay una coincidencia exacta, no mostrar sugerencias
                const hasExactMatch = suggestions.some((address: Address) => 
                    address.direccion.toUpperCase() === upperCalle
                );
                
                setAddressSuggestions(suggestions);
                setShowAddressSuggestions(suggestions.length > 0 && !hasExactMatch);
            } else {
                setAddressSuggestions([]);
                setShowAddressSuggestions(false);
            }
        } catch (error) {
            console.error('Error predicting addresses:', error);
            setAddressSuggestions([]);
            setShowAddressSuggestions(false);
        } finally {
            setLoadingAddressPrediction(false);
        }
    };

    // Función para seleccionar una dirección
    const onSelectAddress = (selectedAddress: Address) => {
        // Primero ocultamos las sugerencias y limpiamos la lista
        setShowAddressSuggestions(false);
        setAddressSuggestions([]);
        // Marcamos que no queremos hacer llamada API en el próximo efecto
        setSkipAddressApiCall(true);
        // Finalmente actualizamos el valor (esto disparará el useEffect)
        setCalle(selectedAddress.direccion.toUpperCase());
    };

    // Función para renderizar texto con resaltado
    const renderHighlightedText = (text: string, query: string) => {
        if (!query) return text;
        
        const upperText = text.toUpperCase();
        const upperQuery = query.toUpperCase();
        const index = upperText.indexOf(upperQuery);
        
        if (index === -1) return text;
        
        const beforeMatch = text.substring(0, index);
        const match = text.substring(index, index + query.length);
        const afterMatch = text.substring(index + query.length);
        
        return {
            beforeMatch,
            match,
            afterMatch,
            hasMatch: true
        };
    };

    // Control del modal inferior (alias)
    const openAliasModal = () => {
        if (!postalCodeResult) return;
        setAliasModalOpen(true);
        Animated.timing(sheetTranslateY, {
            toValue: 0,
            duration: 260,
            useNativeDriver: true,
        }).start();
    };

    const closeAliasModal = () => {
        Animated.timing(sheetTranslateY, {
            toValue: Dimensions.get('window').height,
            duration: 180,
            useNativeDriver: true,
        }).start(() => {
            setAliasModalOpen(false);
            setAliasText('');
        });
    };

    const onConfirmSave = () => {
        if (!postalCodeResult) return;
        const alias = aliasText.trim();
        if (!alias) return;
        const pc = {
            alias,
            comuna: postalCodeResult.comuna || '',
            calle: postalCodeResult.calle || '',
            numero: String(postalCodeResult.numero ?? ''),
            cpostal: postalCodeResult.cpostal || postalCodeResult.codPostal || postalCodeResult.codigoPostal || '',
        };
        try {
            useCurrentPostalCodeStore.getState().addPostalCode(pc);
        } catch (e) {
            console.warn('No se pudo guardar el código postal localmente', e);
        }
        closeAliasModal();
        setSelectedIndex(1);
    };

    const onFavOptions = (params: { idCodPostal: string; alias: string; direccion: string; codPostal: string }) => {
        // Centralizamos el manejo del menú de opciones de favoritos aquí.
        // Por ahora sólo registramos en consola; luego se puede abrir un ActionSheet o similar.
        console.log('Opciones para el código postal:', params);
    };

    return (
        <PostalCodeContext.Provider value={{
            selectedIndex,
            setSelectedIndex,
            comuna,
            setComuna,
            calle,
            setCalle,
            numero,
            setNumero,
            canSearch,
            searchPostalCode,
            // Predictor de comunas
            communeSuggestions,
            showSuggestions,
            loadingPrediction,
            onSelectCommune,
            renderHighlightedText,
            // Predictor de calles
            addressSuggestions,
            showAddressSuggestions,
            loadingAddressPrediction,
            onSelectAddress,
            // Búsqueda de código postal
            loadingSearch,
            postalCodeResult,
            // Lógica de habilitación de campos
            isCalleEnabled,
            isNumeroEnabled,
            // Postal codes guardados
            postalCodes,
            localPostalCodes,
            loadingPostalCodes,
            refreshPostalCodes,
            loadingPostalRefresh,
            setLoadingPostalRefresh,
            // Loading general
            isLoading,
            // Modal alias
            aliasModalOpen,
            aliasText,
            setAliasText,
            openAliasModal,
            closeAliasModal,
            onConfirmSave,
            sheetTranslateY,
            onFavOptions,
        }}>
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: 'slide_from_right',
                }}
            >
                {children}
            </Stack>
        </PostalCodeContext.Provider>
    );
}