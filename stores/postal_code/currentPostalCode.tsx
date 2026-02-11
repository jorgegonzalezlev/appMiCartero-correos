import { create } from "zustand";
import { createMMKV } from "react-native-mmkv";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

// MMKV compartido como en otros stores no sensibles
export const storage = createMMKV({
  id: "correos.default",
  encryptionKey: "Correos_2025",
});

// Adaptador de MMKV a StateStorage (persist JSON)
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

// Tipo solicitado para el JSON de código postal
export type PostalCodeSimple = {
  alias: string;
  comuna: string;
  calle: string;
  numero: string;
  cpostal: string;
};

type State = {
  postalCodes: PostalCodeSimple[];
};

type Actions = {
  addPostalCode: (pc: PostalCodeSimple) => void;
  setPostalCodes: (list: PostalCodeSimple[]) => void;
  clearPostalCodes: () => void;
  getPostalCodes: () => PostalCodeSimple[];
};

// Store zustand con persistencia en MMKV
const useCurrentPostalCodeStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      postalCodes: [],
      addPostalCode: (pc: PostalCodeSimple) =>
        set((state) => ({ postalCodes: [...state.postalCodes, pc] })),
      setPostalCodes: (list: PostalCodeSimple[]) => set({ postalCodes: list }),
      clearPostalCodes: () => set({ postalCodes: [] }),
      getPostalCodes: () => get().postalCodes,
    }),
    {
      name: "current_postal_code", // clave en MMKV (se mantiene para migrar datos)
      storage: createJSONStorage(() => SecureStorage),
      version: 2,
      migrate: (persistedState: any, version) => {
        // Migración desde v1 (un solo objeto) a v2 (array de objetos)
        if (version === 0 || version === 1) {
          const first = persistedState?.postalCode ? [persistedState.postalCode] : [];
          return { postalCodes: first } as State;
        }
        return persistedState as State;
      },
    }
  )
);

export default useCurrentPostalCodeStore;
