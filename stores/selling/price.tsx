import useAuthStore from "@/stores/auth/auth";
import { create } from "zustand";

// Tipado de la solicitud al endpoint /selling/price
export type PriceRequest = {
  peso: number;
  alto: number;
  largo: number;
  ancho: number;
  idMercado: number;
  tipoTarificacion: number;
  idLineaServicio: number;
  iataInicio: string;
  iataFin: string;
  idTalla?: number; // opcional
  esDomicilio?: boolean; // opcional
};

// Tipado según respuesta del endpoint /selling/price
export type ServicePrice = {
  idServicio: string;
  idServicioAlertran: string;
  nombreServicio: string;
  descripcionServicio: string;
  valor: number;
  domicilio: number; // 0/1
  sucursal: number; // 0/1
  reembolso: string; // "S" | "N"
  tipoPorte: string; // "P" | "D" | etc.
  iataGrupoDestino: string;
  seDeclara: boolean;
};

export type PriceResponse = {
  mensaje: string;
  data: ServicePrice[];
  errores: unknown[];
  codigo: number;
};

type State = {
  mensaje: string | null;
  data: ServicePrice[];
  errores: unknown[];
  loading: boolean;
  error: string | null;
};

type Actions = {
  fetchPrice: (payload: PriceRequest) => Promise<void>;
  clear: () => void;
};

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");

const usePriceStore = create<State & Actions>()((set) => ({
  mensaje: null,
  data: [],
  errores: [],
  loading: false,
  error: null,

  fetchPrice: async (payload: PriceRequest) => {
    set({ loading: true, error: null });
    try {
      const token = useAuthStore.getState().token;
      console.log("PAYLOAD: ",payload)

      const res = await fetch(`${BASE_URL}/selling/price`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(text || res.statusText);
      }

      const json: PriceResponse = await res.json();
      const data = Array.isArray(json?.data) ? json.data : [];
      set({
        mensaje: json?.mensaje ?? null,
        data,
        errores: Array.isArray(json?.errores) ? json.errores : [],
        loading: false,
        error: null,
      });
    } catch (e: any) {
      console.error("Error fetchPrice:", e);
      set({ loading: false, error: e?.message || "Error desconocido" });
    }
  },

  clear: () => set({ mensaje: null, data: [], errores: [], loading: false, error: null }),
}));

export default usePriceStore;
