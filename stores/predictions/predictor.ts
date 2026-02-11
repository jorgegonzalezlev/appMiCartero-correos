import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";
import useAuthStore from "@/stores/auth/auth";
import axios from "axios";

// Instancia de almacenamiento seguro (misma configuración que addresses)
export const storage = createMMKV({
  id: "correos.default",
  encryptionKey: "Correos_2025",
});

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

export type Commune = {
  idPuge: string;
  nombrePuge: string;
  iataPuge: string;
  tipoPuge: string;
};

type State = {
  communes: Commune[];
  loading: boolean;
  error: string | null;
};

type Actions = {
  getCommunes: (query?: string) => Promise<void>;
  clearCommunes: () => void;
};

const usePredictorStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      communes: [],
      loading: false,
      error: null,

      getCommunes: async (query?: string) => {
        // Si ya tenemos comunas y no se pasa un query específico, evitamos recargar innecesariamente
        if (!query && get().communes.length > 0) return;

        set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;
          const url = query 
            ? `https://dev-mwmicartero.correos.cl/address/predict/communes/${query.toUpperCase()}`
            : "https://dev-mwmicartero.correos.cl/address/predict/communes";
          
          const headers: any = {};
          if (token) {
            headers["Authorization"] = "Bearer " + token;
          }

          const response = await axios.get(url, { headers });
          const json = response.data;
          
          // Intentamos extraer las comunas de varias formas posibles según lo visto en el código
          let raw: Commune[] = [];
          if (Array.isArray(json?.communes)) {
            raw = json.communes;
          } else if (Array.isArray(json?.data?.communes)) {
            raw = json.data.communes;
          } else if (Array.isArray(json?.data)) {
            raw = json.data;
          } else if (Array.isArray(json)) {
            raw = json;
          }

          if (query) {
            // Si es una búsqueda específica, mezclamos con lo que ya tenemos para ir alimentando el store
            const existing = get().communes;
            const newCommunes = raw.filter(
              (nc) => !existing.some((ec) => ec.idPuge === nc.idPuge)
            );
            set({ communes: [...existing, ...newCommunes], loading: false });
          } else {
            set({ communes: raw, loading: false, error: null });
          }
        } catch (err) {
          console.error("Error al obtener comunas:", err);
          set({
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido",
          });
        }
      },

      clearCommunes: () => set({ communes: [] }),
    }),
    {
      name: "predictor-store",
      storage: createJSONStorage(() => SecureStorage),
      partialize: (state) => ({
        communes: state.communes,
      }),
    }
  )
);

export default usePredictorStore;
