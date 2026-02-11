import { sanitizeClPhone } from "@/common/utils/phone";
import useAuthStore from "@/stores/auth/auth";
import axios from "axios";
import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

// Instancia de almacenamiento seguro (misma configuración que contacts)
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

// Tipos base
export type Address = {
  uuid: string;
  originalUuid: string;
  id: number;
  originalId: number;
  nombreDireccion: string;
  region: string;
  comuna: string;
  originalComuna: string;
  iataComuna: string;
  calle: string;
  numero: string;
  casaDepto?: string;
  referencia?: string;
  codigoPostal: string;
  codigoPostalComunal?: string;
  latitud?: string;
  longitud?: string;
  esCasilla: boolean;
  originalEsCasilla: boolean;
  numeroCasilla?: string;
  idSucursal: number;
  iataSucursal: string;
  esContacto: boolean;
  originalEsContacto: boolean;
  nombreContacto: string;
  apellidoContacto: string;
  emailContacto: string;
  numeroDocumentoContacto?: string;
  telefonoContacto: string;
  grupoDireccionesId: number;
  originalGrupoDireccionesId: number;
  userId: number;
  originalUserId: number;
  telefono: string;
  nombreSucursal: string;
  esFavorito: boolean;
  updateDate: string;
};

// Estado + acciones
type State = {
  listName: string | null;
  listId: number | null;
  addresses: Address[];
  loading: boolean;
  error: string | null;
};

type Actions = {
  getAddresses: () => Promise<void>;
  addAddress: (payload: AddAddressPayload) => Promise<void>;
  updateAddress: (payload: UpdateAddressPayload) => Promise<void>;
  deleteAddress: (id_address: number | string) => Promise<void>;
  setFavoriteAddress: (id_address: number) => Promise<void>;
  clearAddresses: () => void;
};

// Mapper de backend a Address
function mapAddressFromResponse(item: any): Address {
  return {
    uuid: item._uuid,
    originalUuid: item._originalUuid,
    id: item._id,
    originalId: item._originalId,
    nombreDireccion: item._nombreDireccion,
    region: item._region,
    comuna: item._comuna,
    originalComuna: item._originalComuna,
    iataComuna: item._iataComuna,
    calle: item._calle,
    numero: item._numero,
    casaDepto: item._casaDepto,
    referencia: item._referencia,
    codigoPostal: item._codigoPostal,
    codigoPostalComunal: item._codigoPostalComunal,
    latitud: item._latitud,
    longitud: item._longitud,
    esCasilla: item._esCasilla,
    originalEsCasilla: item._originalEsCasilla,
    numeroCasilla: item._numeroCasilla,
    idSucursal: item._idSucursal,
    iataSucursal: item._iataSucursal,
    esContacto: item._esContacto,
    originalEsContacto: item._originalEsContacto,
    nombreContacto: item._nombreContacto,
    apellidoContacto: item._apellidoContacto,
    emailContacto: item._emailContacto,
    numeroDocumentoContacto: item._numeroDocumentoContacto,
    telefonoContacto: item._telefonoContacto,
    grupoDireccionesId: item._grupoDireccionesId,
    originalGrupoDireccionesId: item._originalGrupoDireccionesId,
    userId: item._userId,
    originalUserId: item._originalUserId,
    telefono: item._telefono,
    nombreSucursal: item._nombreSucursal,
    esFavorito: item._esFavorito,
    updateDate: item._updateDate,
  };
}

// Store de direcciones
const useAddressesStore = create<State & Actions>()(
  persist(
    (set) => ({
      listName: null,
      listId: null,
      addresses: [],
      loading: false,
      error: null,

      getAddresses: async () => {
        // set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;
          const response = await axios.get(
            (process.env.EXPO_PUBLIC_API_URL || "") + "/address/user",
            {
              headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
              },
            }
          );
          const json = response.data;
          console.log("JSON de direcciones:", json);
          // La API devuelve un objeto con nombreLista, idLista, direccionesPersonales
          const listName = json?.nombreLista ?? null;
          const listId = json?.idLista ?? null;
          const raw = Array.isArray(json?.direccionesPersonales)
            ? json.direccionesPersonales
            : [];

          const mapped: Address[] = raw.map(mapAddressFromResponse);

          set({
            listName,
            listId,
            addresses: mapped,
            // loading: false,
            error: null,
          });

          set({
            // listName,
            // listId,
            // addresses: mapped,
            loading: false,
            // error: null,
          });
        } catch (err) {
          console.error("Error al obtener direcciones:", err);
          set({
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido",
          });
        }
      },

      // POST /address/user (Add Address)
      addAddress: async (payload: AddAddressPayload) => {
        set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;
          console.log("payload: ", payload);
          console.log(
            "url: ",
            (process.env.EXPO_PUBLIC_API_URL || "") + "/address/user"
          );
          console.log("token: ", token);
          // Sanitiza el payload: si alguna propiedad viene undefined o null, enviarla como ""
          // Además, limpia teléfonos con la utilidad compartida

          const sanitizePayloadToEmptyStrings = (obj: Record<string, any>) => {
            const result: Record<string, any> = {};
            Object.entries(obj || {}).forEach(([key, value]) => {
              // Si la propiedad no existe (undefined/null), la convertimos a string vacío
              if (value === undefined || value === null) {
                result[key] = "";
              } else {
                // Campos de teléfono: limpiar con utilidad compartida
                if (
                  key === "telefono" ||
                  key === "telefonoContacto" ||
                  key === "phone"
                ) {
                  result[key] = sanitizeClPhone(value);
                } else {
                  result[key] = value;
                }
              }
            });
            return result;
          };

          const sanitizedPayload = sanitizePayloadToEmptyStrings(
            payload as unknown as Record<string, any>
          );
          const response = await axios.post(
            (process.env.EXPO_PUBLIC_API_URL || "") + "/address/user",
            sanitizedPayload,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
              },
            }
          );
          console.log(response);
          const json = response.data;
          // La API responde con el mismo body del GET de direcciones
          const listName = json?.nombreLista ?? null;
          const listId = json?.idLista ?? null;
          const raw = Array.isArray(json?.direccionesPersonales)
            ? json.direccionesPersonales
            : [];

          const mapped: Address[] = raw.map(mapAddressFromResponse);

          set({
            listName,
            listId,
            addresses: mapped,
            loading: false,
            error: null,
          });
        } catch (err) {
          console.error("Error al agregar dirección:", err);
          set({
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido",
          });
        }
      },

      // PUT /address/user (Update Address)
      updateAddress: async (payload: UpdateAddressPayload) => {
        set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;
          // Sanitiza el payload: si alguna propiedad viene undefined o null, enviarla como ""
          // Además, limpia teléfonos con la utilidad compartida

          const sanitizePayloadToEmptyStrings = (obj: Record<string, any>) => {
            const result: Record<string, any> = {};
            Object.entries(obj || {}).forEach(([key, value]) => {
              if (value === undefined || value === null) {
                result[key] = "";
              } else {
                if (
                  key === "telefono" ||
                  key === "telefonoContacto" ||
                  key === "phone"
                ) {
                  result[key] = sanitizeClPhone(value);
                } else {
                  result[key] = value;
                }
              }
            });
            return result;
          };

          const sanitizedPayload = sanitizePayloadToEmptyStrings(
            payload as unknown as Record<string, any>
          );
          const response = await axios.put(
            (process.env.EXPO_PUBLIC_API_URL || "") + "/address/user",
            sanitizedPayload,
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
              },
            }
          );
          const json = response.data;
          const listName = json?.nombreLista ?? null;
          const listId = json?.idLista ?? null;
          const raw = Array.isArray(json?.direccionesPersonales)
            ? json.direccionesPersonales
            : [];

          const mapped: Address[] = raw.map(mapAddressFromResponse);

          set({
            listName,
            listId,
            addresses: mapped,
            loading: false,
            error: null,
          });
        } catch (err) {
          console.error("Error al actualizar dirección:", err);
          set({
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido",
          });
        }
      },

      // PUT /address/favorite/address (Set favorite address)
      setFavoriteAddress: async (id_address: number) => {
        set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;
          const response = await axios.put(
            (process.env.EXPO_PUBLIC_API_URL || "") +
              "/address/favorite/address",
            { id_address },
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
              },
            }
          );
          const json = response.data;
          const listName = json?.nombreLista ?? null;
          const listId = json?.idLista ?? null;
          const raw = Array.isArray(json?.direccionesPersonales)
            ? json.direccionesPersonales
            : [];

          const mapped: Address[] = raw.map(mapAddressFromResponse);

          set({
            listName,
            listId,
            addresses: mapped,
            loading: false,
            error: null,
          });
        } catch (err) {
          console.error("Error al establecer dirección favorita:", err);
          set({
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido",
          });
        }
      },

      // DELETE /address (Address)
      deleteAddress: async (id_address: number | string) => {
        set({ loading: true, error: null });
        try {
          const token = useAuthStore.getState().token;
          const response = await axios.delete(
            (process.env.EXPO_PUBLIC_API_URL || "") + "/address",
            {
              headers: {
                "Content-Type": "application/json",
                Authorization: "Bearer " + token,
              },
              data: { id_address: String(id_address) },
            }
          );
          const json = response.data;
          console.log("JSON de direcciones:", json);
          // Si la API responde con el mismo body del GET de direcciones
          const listName = json?.nombreLista ?? null;
          const listId = json?.idLista ?? null;
          const raw = Array.isArray(json?.direccionesPersonales)
            ? json.direccionesPersonales
            : [];

          const mapped: Address[] = raw.map(mapAddressFromResponse);

          if (mapped.length || listName !== null || listId !== null) {
            // Respuesta en formato esperado
            set({
              listName,
              listId,
              addresses: mapped,
              loading: false,
              error: null,
            });
          } else {
            // Fallback: filtrar localmente si el backend no devolvió el formato esperado
            set((state) => ({
              addresses: state.addresses.filter(
                (a) => String(a.id) !== String(id_address)
              ),
              loading: false,
              error: null,
            }));
          }
        } catch (err) {
          console.error("Error al eliminar dirección:", err);
          set({
            loading: false,
            error: err instanceof Error ? err.message : "Error desconocido",
          });
        }
      },

      clearAddresses: () =>
        set({ addresses: [], listId: null, listName: null }),
    }),
    {
      name: "addresses-store",
      storage: createJSONStorage(() => SecureStorage),
      partialize: (state) => ({
        listName: state.listName,
        listId: state.listId,
        addresses: state.addresses,
      }),
    }
  )
);

export default useAddressesStore;

// Payload para crear una dirección
export type AddAddressPayload = {
  address_name: string;
  region: string;
  commune: string;
  iata_commune: string;
  address_street: string;
  address_number: string;
  house_apartment?: string;
  reference?: string;
  postalCode: string;
  postalCode_commune?: string;
  cod_office?: string;
  latitude?: number;
  longitude?: number;
  idAddress_list?: number;
  phone?: string;
};

// Payload para actualizar una dirección
export type UpdateAddressPayload = {
  idAddress: number;
  address_name: string;
  region: string;
  commune: string;
  address_street: string;
  address_number: string;
  house_apartment?: string;
  reference?: string;
  postalCode: string;
  postalCode_commune?: string;
  latitude?: string;
  longitude?: string;
  mailbox_number?: string;
  phone?: string;
};
