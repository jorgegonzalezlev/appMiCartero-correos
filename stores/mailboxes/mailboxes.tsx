import useAuthStore from "@/stores/auth/auth";
import axios from "axios";
import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

// Almacenamiento seguro consistente con otros stores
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

// Tipo básico de Mailbox (según payload usado en AddInbox y endpoints)
export type Mailbox = {
  id?: number;
  idAddress?: number;
  address_name: string;
  region: string;
  commune: string;
  address_street: string;
  address_number: string;
  postalCode: string;
  postalCode_commune: string;
  cod_office: string;
  latitude?: number;
  longitude?: number;
  mailbox_number: string;
  office_id: string;
  idAddress_list: number;
  phone: string;
  office_name: string;
};

export type AddMailboxPayload = Omit<Mailbox, "id" | "idAddress">;

export type UpdateMailboxPayload = {
  idAddress: number;
  address_name?: string;
  commune?: string;
  cod_office?: string;
  mailbox_number?: string;
  phone?: string;
  office_name?: string;
  postalCode?: string;
};

type State = {
  mailboxes: Mailbox[];
  loading: boolean;
  error: string | null;
};

type Actions = {
  getMailboxes: () => Promise<void>;
  addMailbox: (payload: AddMailboxPayload) => Promise<void>;
  updateMailbox: (payload: UpdateMailboxPayload) => Promise<void>;
  clear: () => void;
};

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");

const useMailboxesStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      mailboxes: [],
      loading: false,
      error: null,

      getMailboxes: async () => {
        set({ loading: true, error: null });
        try {
          const response = await axios.get(`${BASE_URL}/address/mailboxes`, {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: "Bearer " + useAuthStore.getState().token,
            },
          });

          const json = response.data;
          console.log(json)
          // La respuesta viene en direccionesPersonales segun el nuevo formato
          const rawList: any[] = Array.isArray(json?.direccionesPersonales)
            ? json.direccionesPersonales
            : Array.isArray(json)
            ? json
            : Array.isArray(json?.msg)
            ? json.msg
            : [];

          const list: Mailbox[] = rawList.map((item: any) => ({
            id: item._id ?? item.id,
            idAddress: item._id ?? item.id,
            address_name: item._nombreDireccion ?? item.address_name,
            region: item._region ?? item.region,
            commune: item._comuna ?? item.commune,
            address_street: item._calle ?? item.address_street,
            address_number: item._numero ?? item.address_number,
            postalCode: item._codigoPostal ?? item.postalCode,
            postalCode_commune: item._codigoPostalComunal ?? item.postalCode_commune,
            cod_office: item._iataSucursal ?? item.cod_office,
            latitude: item._latitud ? parseFloat(item._latitud) : item.latitude,
            longitude: item._longitud ? parseFloat(item._longitud) : item.longitude,
            mailbox_number: item._numeroCasilla ?? item.mailbox_number,
            office_id: item._idSucursal ?? item.office_id,
            idAddress_list: item._grupoDireccionesId ?? item.idAddress_list,
            phone: item._telefono ?? item.phone,
            office_name: item._nombreSucursal ?? item.office_name,
          }));

          set({ mailboxes: list, loading: false, error: null });
        } catch (e: any) {
          console.error("Error getMailboxes:", e);
          set({ loading: false, error: e?.message || "Error desconocido" });
        }
      },

      addMailbox: async (payload: AddMailboxPayload) => {
        set({ loading: true, error: null });
        try {
          // Limpia campos undefined
          const body: Record<string, any> = { ...payload };
          Object.keys(body).forEach((k) => body[k] === undefined && delete body[k]);

          await axios.post(`${BASE_URL}/address/mailbox`, body, {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: "Bearer " + useAuthStore.getState().token,
            },
          });

          // Si el backend devuelve el elemento creado, podríamos agregarlo al estado
          // Para mantener consistencia, refrescamos lista
          await get().getMailboxes().catch(() => void 0);
          set({ loading: false, error: null });
        } catch (e: any) {
          console.error("Error addMailbox:", e);
          set({ loading: false, error: e?.message || "Error desconocido" });
          throw e; // re-lanzar por si la UI quiere capturarlo
        }
      },

      updateMailbox: async (payload: UpdateMailboxPayload) => {
        set({ loading: true, error: null });
        try {
          const body: Record<string, any> = { ...payload };
          // Aseguramos que idAddress sea un número según el DTO
          if (body.idAddress !== undefined) {
            body.idAddress = Number(body.idAddress);
          }
          Object.keys(body).forEach((k) => body[k] === undefined && delete body[k]);
          
          await axios.put(`${BASE_URL}/address/mailbox`, body, {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
              Authorization: "Bearer " + useAuthStore.getState().token,
            },
          });

          await get().getMailboxes().catch(() => void 0);
          set({ loading: false, error: null });
        } catch (e: any) {
          console.error("Error updateMailbox:", e);
          set({ loading: false, error: e?.message || "Error desconocido" });
          throw e;
        }
      },

      clear: () => set({ mailboxes: [], loading: false, error: null }),
    }),
    {
      name: "mailboxes",
      storage: createJSONStorage(() => SecureStorage),
    }
  )
);

export default useMailboxesStore;
