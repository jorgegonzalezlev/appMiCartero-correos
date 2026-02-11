import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";
import { createMMKV } from 'react-native-mmkv'

export const storage = createMMKV({
    id: 'correos.secure',
    encryptionKey: 'Correos_app_2025_auth'
})

// Configuración de almacenamiento seguro
const SecureStorage: StateStorage = {
    getItem: async (name: string): Promise<string | null> => {
        return storage.getString(name)?.toString() || null;
    },
    setItem: async (name: string, value: string): Promise<void> => {
        console.log(name, value)
        storage.set(name, value);
    },
    removeItem: async (name: string): Promise<void> => {
        storage.remove(name);
    },
};

// Tipos para el estado y las acciones
type State = {
    token: string;
};

type Actions = {
    setAuthTokens: (token: string) => void;
    resetAuthTokens: () => void;
};

// Implementación del store de Zustand
const useAuthStore = create<State & Actions>()(
    persist(
        (set) => ({
            token: "",
            setAuthTokens: (token: string) => {
                set(() => ({ token }))
            },
            resetAuthTokens: () =>
                set(() => ({
                    token: "",
                })),
        }),
        {
            name: "auth",
            storage: createJSONStorage(() => SecureStorage),
        }
    )
);

export default useAuthStore;
