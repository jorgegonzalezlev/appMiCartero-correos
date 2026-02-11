import useAuthStore from "@/stores/auth/auth";
import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

export const storage = createMMKV({
    id: 'correos.default',
    encryptionKey: 'Correos_2025'
})

// Configuración de almacenamiento seguro
const SecureStorage: StateStorage = {
    getItem: async (name: string): Promise<string | null> => {
        return storage.getString(name)?.toString() || null;
    },
    setItem: async (name: string, value: string): Promise<void> => {
        storage.set(name, value);
    },
    removeItem: async (name: string): Promise<void> => {
        storage.remove(name);
    },
};

// Tipo para una oficina individual
export type Office = {
    uuid: string;
    // Valores "originales" provenientes del backend
    originalUuid?: string;
    id: number;
    identificador: string;
    originalIdentificador?: string;
    codSucursal: string;
    originalCodSucursal?: string;
    tipoSucursal: string;
    originalTipoSucursal?: string;
    nombre: string;
    originalNombre?: string;
    codComuna: string;
    originalCodComuna?: string;
    comuna: string;
    originalComuna?: string;
    calle: string;
    numeracion: string;
    codPostal: string;
    // Campos adicionales de negocio
    pagoDestino?: string;
    codRegion: string;
    region: string;
    originalRegion?: string;
    horarioSemanaAM?: string;
    horarioSemanaPM?: string;
    horarioSabadoAM?: string;
    horarioDomingo?: string;
    envioPaquetes: string;
    envioDocumentos: string;
    retiroPaquetes: string;
    retiroDocumentos: string;
    casilla?: string;
    originalCasilla?: string;
    textoDocumentos?: string;
    textoPaqueteria?: string;
    textoGirosDinero?: string;
    informatizada?: string;
    girosInternacionalesMoneygram?: string;
    latitud: string;
    longitud: string;
    cerrado: string;
    originalCerrado?: string;
    soloComuna: boolean;
    originalSoloComuna?: boolean;
    setOriginalSoloComuna?: boolean;
    envioDomicilio: boolean;
    originalEnvioDomicilio?: boolean;
    setOriginalEnvioDomicilio?: boolean;
    retiroDomicilio: boolean;
    originalRetiroDomicilio?: boolean;
    setOriginalRetiroDomicilio?: boolean;
    permiteAdmision: boolean;
    originalPermiteAdmision?: boolean;
    setOriginalPermiteAdmision?: boolean;
    agenciaOrigen: boolean;
    originalAgenciaOrigen?: boolean;
    setOriginalAgenciaOrigen?: boolean;
    permitePreAdmision: boolean;
    originalPermitePreAdmision?: boolean;
    setOriginalPermitePreAdmision?: boolean;
    permiteDevolucion: boolean;
    permiteReversa: boolean;
    enviosPrecargadosEnSV: boolean;
    enviosPagadosEnSV: boolean;
    fechaModificacion: string;
    corteLunes: number;
    estadoCorteLunes: boolean;
    corteMartes: number;
    estadoCorteMartes: boolean;
    corteMiercoles: number;
    estadoCorteMiercoles: boolean;
    corteJueves: number;
    estadoCorteJueves: boolean;
    corteViernes: number;
    estadoCorteViernes: boolean;
    corteSabado: number;
    estadoCorteSabado: boolean;
    corteDomingo: number;
    estadoCorteDomingo: boolean;
    // Flags y metadatos adicionales
    columnBitmask?: number;
    cachedModel?: boolean;
    isNew?: boolean;
};

// Tipos para el estado y las acciones
type State = {
    offices: Office[];
    loading: boolean;
    error: string | null;
};

type Actions = {
    getOffices: () => Promise<void>;
    clearOffices: () => void;
};

// Función para mapear la respuesta de la API al tipo Office
function mapOfficeFromResponse(office: any): Office {
    return {
        uuid: office._uuid,
        originalUuid: office._originalUuid,
        id: office._id,
        identificador: office._identificador,
        originalIdentificador: office._originalIdentificador,
        codSucursal: office._codSucursal,
        originalCodSucursal: office._originalCodSucursal,
        tipoSucursal: office._tipoSucursal,
        originalTipoSucursal: office._originalTipoSucursal,
        nombre: office._nombre,
        originalNombre: office._originalNombre,
        codComuna: office._codComuna,
        originalCodComuna: office._originalCodComuna,
        comuna: office._comuna,
        originalComuna: office._originalComuna,
        calle: office._calle,
        numeracion: office._numeracion,
        codPostal: office._codPostal,
        pagoDestino: office._pagoDestino,
        codRegion: office._codRegion,
        region: office._region,
        originalRegion: office._originalRegion,
        horarioSemanaAM: office._horarioSemanaAM,
        horarioSemanaPM: office._horarioSemanaPM,
        horarioSabadoAM: office._horarioSabadoAM,
        horarioDomingo: office._horarioDomingo,
        envioPaquetes: office._envioPaquetes,
        envioDocumentos: office._envioDocumentos,
        retiroPaquetes: office._retiroPaquetes,
        retiroDocumentos: office._retiroDocumentos,
        casilla: office._casilla,
        originalCasilla: office._originalCasilla,
        textoDocumentos: office._textoDocumentos,
        textoPaqueteria: office._textoPaqueteria,
        textoGirosDinero: office._textoGirosDinero,
        informatizada: office._informatizada,
        girosInternacionalesMoneygram: office._girosInternacionalesMoneygram,
        latitud: office._latitud,
        longitud: office._longitud,
        cerrado: office._cerrado,
        originalCerrado: office._originalCerrado,
        soloComuna: office._soloComuna,
        originalSoloComuna: office._originalSoloComuna,
        setOriginalSoloComuna: office._setOriginalSoloComuna,
        envioDomicilio: office._envioDomicilio,
        originalEnvioDomicilio: office._originalEnvioDomicilio,
        setOriginalEnvioDomicilio: office._setOriginalEnvioDomicilio,
        retiroDomicilio: office._retiroDomicilio,
        originalRetiroDomicilio: office._originalRetiroDomicilio,
        setOriginalRetiroDomicilio: office._setOriginalRetiroDomicilio,
        permiteAdmision: office._permiteAdmision,
        originalPermiteAdmision: office._originalPermiteAdmision,
        setOriginalPermiteAdmision: office._setOriginalPermiteAdmision,
        agenciaOrigen: office._agenciaOrigen,
        originalAgenciaOrigen: office._originalAgenciaOrigen,
        setOriginalAgenciaOrigen: office._setOriginalAgenciaOrigen,
        permitePreAdmision: office._permitePreAdmision,
        originalPermitePreAdmision: office._originalPermitePreAdmision,
        setOriginalPermitePreAdmision: office._setOriginalPermitePreAdmision,
        permiteDevolucion: office._permiteDevolucion,
        permiteReversa: office._permiteReversa,
        enviosPrecargadosEnSV: office._enviosPrecargadosEnSV,
        enviosPagadosEnSV: office._enviosPagadosEnSV,
        fechaModificacion: office._fechaModificacion,
        corteLunes: office._corteLunes,
        estadoCorteLunes: office._estadoCorteLunes,
        corteMartes: office._corteMartes,
        estadoCorteMartes: office._estadoCorteMartes,
        corteMiercoles: office._corteMiercoles,
        estadoCorteMiercoles: office._estadoCorteMiercoles,
        corteJueves: office._corteJueves,
        estadoCorteJueves: office._estadoCorteJueves,
        corteViernes: office._corteViernes,
        estadoCorteViernes: office._estadoCorteViernes,
        corteSabado: office._corteSabado,
        estadoCorteSabado: office._estadoCorteSabado,
        corteDomingo: office._corteDomingo,
        estadoCorteDomingo: office._estadoCorteDomingo,
        columnBitmask: office._columnBitmask,
        cachedModel: office._cachedModel,
        isNew: office._new,
    };
}

// Implementación del store de Zustand
const useOfficesStore = create<State & Actions>()(
    persist(
        (set) => ({
            offices: [],
            loading: false,
            error: null,

            getOffices: async () => {
                set({ loading: true, error: null });
                try {
                    const response = await fetch(process.env.EXPO_PUBLIC_API_URL + '/offices/offices', {
                        method: 'GET',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + useAuthStore.getState().token,
                        }
                    });

                    const json = await response.json();

                    if (json.msg && Array.isArray(json.msg)) {
                        const mappedOffices = json.msg.map(mapOfficeFromResponse);
                        set({
                            offices: mappedOffices,
                            loading: false,
                            error: null
                        });
                    } else {
                        throw new Error('Formato de respuesta inválido');
                    }
                } catch (error) {
                    console.error('Error al obtener oficinas:', error);
                    set({
                        loading: false,
                        error: error instanceof Error ? error.message : 'Error desconocido'
                    });
                }
            },

            clearOffices: () =>
                set(() => ({
                    offices: [],
                    loading: false,
                    error: null
                })),
        }),
        {
            name: "offices",
            storage: createJSONStorage(() => SecureStorage),
        }
    )
);

export default useOfficesStore;