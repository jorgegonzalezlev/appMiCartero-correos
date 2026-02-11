import useAuthStore from "@/stores/auth/auth";
import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

// Tipado según respuesta del endpoint /selling/tallas
export type Talla = {
  id: number;
  talla: string;
  pesoDesde: number;
  pesoHasta: number;
  largo: number;
  ancho: number;
  alto: number;
  idLineaServicio: string;
  estado: number;
  fechaCreacion: string; // ISO date
  titulo: string;
  descripcion: string;
  icono: string | null;
};

type State = {
  tallas: Talla[];
  loading: boolean;
  error: string | null;
};

type Actions = {
  fetchTallas: () => Promise<void>;
  clear: () => void;
};

// MMKV seguro (seguir patrón de otros stores)
const storage = createMMKV({
  id: "selling.tallas",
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

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");

const useTallasStore = create<State & Actions>()(
  persist(
    (set) => ({
      tallas: [],
      loading: false,
      error: null,

      fetchTallas: async () => {
        set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;

          // El backend actual usa GET con body (según cURL provisto)
          // Respetamos el Content-Type text/plain y cuerpo JSON como en el ejemplo.
          const res = await fetch(`${BASE_URL}/selling/tallas`, {
            method: "GET",
            headers: {
              Accept: "application/json",
              "Content-Type": "text/plain",
              Authorization: "Bearer " + token,
            },
          });

          console.log('res: ', res)

          if (!res.ok) {
            const text = await res.text().catch(() => "");
            throw new Error(text || res.statusText);
          }

          const json = await res.json();
          const list: any[] = Array.isArray(json?.data) ? json.data : [];
          set({ tallas: list as Talla[], loading: false, error: null });
        } catch (e: any) {
          console.error("Error fetchTallas:", e);
          set({ loading: false, error: e?.message || "Error desconocido" });
        }
      },

      clear: () => set({ tallas: [], loading: false, error: null }),
    }),
    {
      name: "selling.tallas",
      storage: createJSONStorage(() => SecureStorage),
    }
  )
);

export default useTallasStore;
