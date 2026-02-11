import { create } from "zustand";
import { createMMKV } from "react-native-mmkv";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

// Tipo de la respuesta del servicio de términos
export type TermsResponse = {
  text: string;
  updatedAt: string | null;
};

type State = {
  terms: TermsResponse | null;
  lastFetch: number | null; // timestamp del último fetch
  isLoading: boolean;
  error: string | null;
};

type Actions = {
  setTerms: (data: TermsResponse) => void;
  clearTerms: () => void;
  setLoading: (loading: boolean) => void;
  shouldRefetch: () => boolean;
  fetchTerms: (token: string) => Promise<void>;
};

// MMKV dedicado para configuración (persistencia)
const mmkv = createMMKV({
  id: "correos.configuration",
  encryptionKey: "Correos_app_2025_configuration",
});

// Adaptador MMKV -> StateStorage (para persist with JSON)
const StorageAdapter: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    return mmkv.getString(name) ?? null;
  },
  setItem: async (name: string, value: string): Promise<void> => {
    mmkv.set(name, value);
  },
  removeItem: async (name: string): Promise<void> => {
    mmkv.remove(name);
  },
};

// Duración de cache: 5 minutos
const CACHE_DURATION = 5 * 60 * 1000;

const TERMS_URL = "https://dev-mwmicartero.correos.cl/configuration/terms";

const useTermsStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      terms: null,
      lastFetch: null,
      isLoading: false,
      error: null,

      setTerms: (data: TermsResponse) => {
        set({ terms: data, lastFetch: Date.now(), isLoading: false, error: null });
      },

      clearTerms: () => {
        set({ terms: null, lastFetch: null, isLoading: false, error: null });
      },

      setLoading: (loading: boolean) => set({ isLoading: loading }),

      shouldRefetch: () => {
        const { lastFetch } = get();
        if (!lastFetch) return true;
        return Date.now() - lastFetch > CACHE_DURATION;
      },

      fetchTerms: async (token: string) => {
        // Respetar cache para evitar llamadas innecesarias
        if (!get().shouldRefetch()) return;
        set({ isLoading: true, error: null });
        try {
          const res = await fetch(TERMS_URL, {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (!res.ok) {
            const text = await res.text().catch(() => "");
            throw new Error(`HTTP ${res.status} ${res.statusText} ${text}`.trim());
          }
          const json = (await res.json()) as TermsResponse;
          // Validar forma mínima esperada
          const data: TermsResponse = {
            text: typeof json?.text === "string" ? json.text : "",
            updatedAt: json?.updatedAt ?? null,
          };
          console.log(data)
          set({ terms: data, lastFetch: Date.now(), isLoading: false, error: null });
        } catch (e: any) {
          set({ isLoading: false, error: e?.message ?? "Unknown error" });
        }
      },
    }),
    {
      name: "configuration_terms",
      storage: createJSONStorage(() => StorageAdapter),
      version: 1,
    }
  )
);

export default useTermsStore;
