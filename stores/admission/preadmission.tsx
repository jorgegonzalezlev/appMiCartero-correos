import useAuthStore from "@/stores/auth/auth";
import axios from "axios";
import { create } from "zustand";

export interface Preadmission {
  idEnvio: string;
  nombreImpositor: string;
  impositor: Impositor;
  rutImpositor: string;
  tipoDocumentoRemitente: string;
  emailRemitente: string;
  nombreRemitente: string;
  numSeguimiento: string;
  estaPago: boolean;
  total: number;
  totalServicio: number;
  totaldescuento: number;
  nombreServicio: string;
  servicio: string;
  idTransaccion: string;
  referencia: string;
  etiqueta: Etiqueta;
}

export interface Impositor {
  nombre: string;
  apellido: string;
  numDocumento: string;
  tipoDocumento: string;
}

export interface Etiqueta {
  nacional: boolean;
  bultos: string;
  numeroEnvio: string;
  cdpCuartel: string;
  sdp: string;
  codigoBarras: string;
  abreviaturaServicio: string;
  paisDestino: string;
  destinatario: Destinatario;
  rutRemitente: string;
  peso: string;
  encaminamiento: string;
  remitente: Remitente;
  servicio: string;
  tipoPorte: string;
  fecha: string;
  reembolso: string;
  transporte: string;
  codigoCliente: string;
  nombreCliente: string;
  origen: string;
  plantaDestino: string;
  referencia: string;
  tarifa: string;
  tipo: string;
}

export interface Destinatario {
  nombre: string;
  complemento: string;
  comuna: string;
  direccion: string;
  telefono: string;
  rut: string;
}

export interface Remitente {
  nombre: string;
  telefono: string;
  complemento: string;
  comuna: string;
  direccion: string;
}

type State = {
  preadmissions: Preadmission[];
  selectedPreadmissions: Preadmission[];
  selectedIata: string | null;
  loading: boolean;
  error: string | null;
};

type Actions = {
  getPreadmissions: (rut: string, iata: string) => Promise<void>;
  setSelectedPreadmissions: (preadmissions: Preadmission[]) => void;
  addSelectedPreadmission: (preadmission: Preadmission) => void;
  removeSelectedPreadmission: (idEnvio: string) => void;
  setSelectedIata: (iata: string | null) => void;
  clear: () => void;
};

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");

const usePreadmissionStore = create<State & Actions>((set) => ({
  preadmissions: [],
  selectedPreadmissions: [],
  selectedIata: null,
  loading: false,
  error: null,

  getPreadmissions: async (rut: string, iata: string) => {
    set({ loading: true, error: null, selectedIata: iata });
    try {
      const response = await axios.get(`${BASE_URL}/preadmission`, {
        params: {
          docImpositor: rut,
          iataSucursal: iata,
          estaPagado: true,
        },
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + useAuthStore.getState().token,
        },
      });

      set({ preadmissions: response.data, loading: false, error: null });
    } catch (e: any) {
      console.error("Error getPreadmissions:", e);
      set({ loading: false, error: e?.message || "Error al obtener las preadmisiones" });
      throw e;
    }
  },

  setSelectedPreadmissions: (preadmissions: Preadmission[]) => set({ selectedPreadmissions: preadmissions }),

  addSelectedPreadmission: (preadmission: Preadmission) => set((state) => ({
    selectedPreadmissions: [...state.selectedPreadmissions, preadmission]
  })),

  removeSelectedPreadmission: (idEnvio: string) => set((state) => ({
    selectedPreadmissions: state.selectedPreadmissions.filter(p => p.idEnvio !== idEnvio)
  })),

  setSelectedIata: (iata: string | null) => set({ selectedIata: iata }),

  clear: () => set({ preadmissions: [], selectedPreadmissions: [], selectedIata: null, loading: false, error: null }),
}));

export default usePreadmissionStore;
