import { createMMKV } from 'react-native-mmkv';
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

export const storage = createMMKV({
    id: 'correos.shipping',
    encryptionKey: 'Correos_app_2025_shipping'
})

// Configuración de almacenamiento seguro
const SecureStorage: StateStorage = {
    getItem: async (name: string): Promise<string | null> => {
        return storage.getString(name)?.toString() || null;
    },
    setItem: async (name: string, value: string): Promise<void> => {
    console.log('Saving to shipping store:', name, value);
    storage.set(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    storage.remove(name);
  },
};

// Tipos para el estado y las acciones
type ShipmentItem = {
    _uuid: string;
    _id: number;
    _rutCliente: string;
    _codigoSeguimiento: string;
    _descripcion: string;
    _modoIngreso: string;
    _fecha: string;
    _codigo?: string;
    _codigoTransaccion: string;
};

type State = {
    savedShipments: ShipmentItem[];
    lastFetch: number | null; // timestamp de la última consulta
    isLoading: boolean;
};

type Actions = {
    setSavedShipments: (shipments: ShipmentItem[]) => void;
    clearSavedShipments: () => void;
    setLoading: (loading: boolean) => void;
    shouldRefetch: () => boolean; // verifica si necesita hacer fetch
};

// Cache válido por 5 minutos (300,000 ms)
const CACHE_DURATION = 5 * 60 * 1000;

// Implementación del store de Zustand
const useSavedShipmentsStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            savedShipments: [],
            lastFetch: null,
            isLoading: false,
            
            setSavedShipments: (shipments: ShipmentItem[]) => {
                set(() => ({ 
                    savedShipments: shipments,
                    lastFetch: Date.now(),
                    isLoading: false
                }))
            },
            
            clearSavedShipments: () => {
                set(() => ({
                    savedShipments: [],
                    lastFetch: null,
                    isLoading: false
                }))
            },
            
            setLoading: (loading: boolean) => {
                set(() => ({ isLoading: loading }))
            },
            
            shouldRefetch: () => {
                const { lastFetch } = get();
                if (!lastFetch) return true; // Primera vez
                return (Date.now() - lastFetch) > CACHE_DURATION; // Más de 5 minutos
            }
        }),
        {
            name: "savedShipments",
            storage: createJSONStorage(() => SecureStorage),
        }
    )
);

export default useSavedShipmentsStore;