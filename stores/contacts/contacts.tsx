import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";
import useAuthStore from "@/stores/auth/auth";
import axios from "axios";
import { sanitizeClPhone } from "@/common/utils/phone";

// Instancia de almacenamiento seguro
export const storage = createMMKV({
    id: "correos.default",
    encryptionKey: "Correos_2025",
});

// (Sanitización de teléfono importada desde util compartido)

// Configuración de almacenamiento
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

// 🧱 Tipos base
export type Contact = {
    uuid: string;
    id: number;
    nombreDireccion: string;
    region: string;
    comuna: string;
    calle: string;
    numero: string;
    codigoPostal: string;
    esCasilla: boolean;
    numeroCasilla?: string;
    idSucursal: number;
    iataSucursal: string;
    nombreContacto: string;
    apellidoContacto: string;
    emailContacto: string;
    telefonoContacto: string;
    grupoDireccionesId: number;
    userId: number;
    latitud?: string;
    longitud?: string;
    esFavorito: boolean;
    createDate: string;
    updateDate: string;
    referencia: string;
    casaDepartamento: string;
    // Campos adicionales presentes en la respuesta del backend
    originalUuid?: string; // _originalUuid
    originalId?: number; // _originalId
    setOriginalId?: boolean; // _setOriginalId
    originalComuna?: string; // _originalComuna
    originalEsCasilla?: boolean; // _originalEsCasilla
    setOriginalEsCasilla?: boolean; // _setOriginalEsCasilla
    esContacto?: boolean; // _esContacto
    originalEsContacto?: boolean; // _originalEsContacto
    setOriginalEsContacto?: boolean; // _setOriginalEsContacto
    numeroDocumentoContacto?: string; // _numeroDocumentoContacto
    telefono?: string; // _telefono
    originalGrupoDireccionesId?: number; // _originalGrupoDireccionesId
    setOriginalGrupoDireccionesId?: boolean; // _setOriginalGrupoDireccionesId
    originalUserId?: number; // _originalUserId
    setOriginalUserId?: boolean; // _setOriginalUserId
    columnBitmask?: number; // _columnBitmask
    cachedModel?: boolean; // _cachedModel
    isNewModel?: boolean; // _new (renombrado para evitar conflicto con palabra reservada)
};

// 🧭 Estado y acciones
type State = {
    contacts: Contact[];
    loading: boolean;
    error: string | null;
    // Listas de contactos disponibles (nombre e id)
    contactLists: ContactListMeta[];
};

type Actions = {
    getContacts: () => Promise<void>;
    addContact: (payload: AddContactPayload) => Promise<void>;
    updateContact: (payload: UpdateContactPayload) => Promise<void>;
    deleteContact: (id_address: number | string) => Promise<void>;
    setFavoriteContact: (id_address: number) => Promise<void>;
    // Crea una nueva lista de contactos en el backend y refresca las listas
    createList: (name: string) => Promise<void>;
    clearContacts: () => void;
};

// Tipos de payload para mantener paridad con addresses y sanitizar datos
export type AddContactPayload = {
    address_name: string;
    region?: string;
    commune: string;
    address_street: string;
    address_number: string;
    postalCode?: string;
    postalCode_commune?: string;
    latitude?: number | string;
    longitude?: number | string;
    contact_name: string;
    contact_lastName: string;
    contact_email: string;
    contact_nid?: string;
    contact_phone: string;
    idAddress_list?: number;
    phone?: string;
};

export type UpdateContactPayload = {
    idAddress: number;
    address_name: string;
    commune: string;
    address_street: string;
    address_number: string;
    house_apartment?: string;
    reference?: string;
    postalCode?: string;
    postalCode_commune?: string;
    latitude?: string | number;
    longitude?: string | number;
    contact_name: string;
    contact_lastName: string;
    contact_email: string;
    contact_nid?: string;
    contact_phone: string;
    phone?: string;
    idAddress_list?: number;
    // requerido por backend en update
    grupoDireccionesId?: string | number;
};

// 🧩 Mapeador del backend al tipo Contact
function mapContactFromResponse(contact: any): Contact {
    return {
        uuid: contact._uuid,
        id: contact._id,
        nombreDireccion: contact._nombreDireccion,
        region: contact._region,
        comuna: contact._comuna,
        calle: contact._calle,
        numero: contact._numero,
        codigoPostal: contact._codigoPostal,
        esCasilla: contact._esCasilla,
        numeroCasilla: contact._numeroCasilla,
        idSucursal: contact._idSucursal,
        iataSucursal: contact._iataSucursal,
        nombreContacto: contact._nombreContacto,
        apellidoContacto: contact._apellidoContacto,
        emailContacto: contact._emailContacto,
        telefonoContacto: contact._telefonoContacto,
        grupoDireccionesId: contact._grupoDireccionesId,
        userId: contact._userId,
        latitud: contact._latitud,
        longitud: contact._longitud,
        esFavorito: contact._esFavorito,
        createDate: contact._createDate,
        updateDate: contact._updateDate,
        // Mapeo de campos adicionales del backend
        originalUuid: contact._originalUuid,
        originalId: contact._originalId,
        setOriginalId: contact._setOriginalId,
        originalComuna: contact._originalComuna,
        originalEsCasilla: contact._originalEsCasilla,
        setOriginalEsCasilla: contact._setOriginalEsCasilla,
        esContacto: contact._esContacto,
        originalEsContacto: contact._originalEsContacto,
        setOriginalEsContacto: contact._setOriginalEsContacto,
        numeroDocumentoContacto: contact._numeroDocumentoContacto,
        telefono: contact._telefono,
        referencia: contact._referencia,
        casaDepartamento: contact._casaDepto,
        originalGrupoDireccionesId: contact._originalGrupoDireccionesId,
        setOriginalGrupoDireccionesId: contact._setOriginalGrupoDireccionesId,
        originalUserId: contact._originalUserId,
        setOriginalUserId: contact._setOriginalUserId,
        columnBitmask: contact._columnBitmask,
        cachedModel: contact._cachedModel,
        isNewModel: contact._new,
    };
}

// Tipo para exponer metadatos de listas de contactos
export type ContactListMeta = {
    nombreLista: string;
    idLista: number;
};

// Utilidad para procesar la respuesta que puede contener múltiples listas
function parseContactsResponse(json: any): { contacts: Contact[]; contactLists: ContactListMeta[] } {
    const contacts: Contact[] = [];
    const contactLists: ContactListMeta[] = [];

    if (Array.isArray(json)) {
        json.forEach((list: any) => {
            if (!list) return;
            if (typeof list.nombreLista !== "undefined" && typeof list.idLista !== "undefined") {
                contactLists.push({ nombreLista: list.nombreLista, idLista: Number(list.idLista) });
            }
            if (Array.isArray(list.direccionesDestinatarios)) {
                list.direccionesDestinatarios.forEach((c: any) => contacts.push(mapContactFromResponse(c)));
            }
        });
    }

    return { contacts, contactLists };
}

// 🏪 Store principal
const useContactsStore = create<State & Actions>()(
    persist(
        (set, get) => ({
            contacts: [],
            loading: false,
            error: null,
            contactLists: [],

            // 🆕 Crear lista de contactos
            createList: async (name: string) => {
                set({ loading: true, error: null });
                try {
                    const token = useAuthStore.getState().token;
                    await axios.post(
                        (process.env.EXPO_PUBLIC_API_URL || "") + "/address/lists",
                        { name_list: name },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: "Bearer " + token,
                            },
                        }
                    );

                    // Tras crear la lista exitosamente, refrescamos contactos y listas
                    await get().getContacts();
                    set({ loading: false, error: null });
                } catch (error) {
                    console.error("Error al crear lista de contactos:", error);
                    set({
                        loading: false,
                        error: error instanceof Error ? error.message : "Error desconocido",
                    });
                }
            },

            // 📥 Obtener contactos
            getContacts: async () => {
                set({ loading: true, error: null });

                try {
                    const token = useAuthStore.getState().token;
                    const response = await axios.get(
                        (process.env.EXPO_PUBLIC_API_URL || "") + "/address/contacts",
                        {
                            headers: {
                                Accept: "application/json",
                                "Content-Type": "application/json",
                                Authorization: "Bearer " + token,
                            },
                        }
                    );
                    const json = response.data;

                    const { contacts, contactLists } = parseContactsResponse(json);
                    if (contacts.length > 0 || contactLists.length > 0) {
                        set({ contacts, contactLists, loading: false, error: null });
                    } else {
                        throw new Error("Formato de respuesta inválido");
                    }
                } catch (error) {
                    console.error("Error al obtener contactos:", error);
                    set({
                        loading: false,
                        error: error instanceof Error ? error.message : "Error desconocido",
                    });
                }
            },

            // ➕ POST /address/contact
            addContact: async (contactData) => {
                set({ loading: true, error: null });
                try {
                    const token = useAuthStore.getState().token;

                    // Construimos un body plano y acotado para evitar referencias cíclicas y campos inesperados
                    const toStr = (v: any) => (v === undefined || v === null ? "" : String(v));
                    const body = {
                        address_name: toStr((contactData as any).address_name),
                        region: toStr((contactData as any).region),
                        commune: toStr((contactData as any).commune),
                        address_street: toStr((contactData as any).address_street),
                        address_number: toStr((contactData as any).address_number),
                        postalCode: toStr((contactData as any).postalCode),
                        postalCode_commune: toStr((contactData as any).postalCode_commune),
                        latitude: toStr((contactData as any).latitude),
                        longitude: toStr((contactData as any).longitude),
                        contact_name: toStr((contactData as any).contact_name),
                        contact_lastName: toStr((contactData as any).contact_lastName),
                        contact_email: toStr((contactData as any).contact_email),
                        contact_nid: toStr((contactData as any).contact_nid),
                        contact_phone: sanitizeClPhone((contactData as any).contact_phone),
                        idAddress_list: ((): any => {
                            const v = (contactData as any).idAddress_list;
                            if (v === undefined || v === null || v === "") return ""; // API previa acepta "" para vacío
                            const num = Number(v);
                            return Number.isFinite(num) ? num : toStr(v);
                        })(),
                        phone: sanitizeClPhone((contactData as any).phone || (contactData as any).contact_phone),
                    };

                    console.log("body: ", body)
                    const response = await axios.post(
                        (process.env.EXPO_PUBLIC_API_URL || "") + "/address/contact",
                        body,
                        {
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: "Bearer " + token,
                            },
                        }
                    );
                    const json = response.data;

                    // Procesar como en GET (múltiples listas)
                    const { contacts, contactLists } = parseContactsResponse(json);
                    if (contacts.length > 0 || contactLists.length > 0) {
                        set({ contacts, contactLists, loading: false, error: null });
                    } else {
                        // Fallback si el formato difiere
                        set({ loading: false, error: null });
                    }
                } catch (error) {
                    console.error("Error al agregar contacto:", error);
                    set({
                        loading: false,
                        error: error instanceof Error ? error.message : "Error desconocido",
                    });
                }
            },

            // ✏️ PUT /address/contact
            updateContact: async (contactData) => {
                set({ loading: true, error: null });

                try {
                    const token = useAuthStore.getState().token;
                    // Sanitizar payload: undefined/null -> ""
                    const sanitizePayloadToEmptyStrings = (obj: Record<string, any>) => {
                        const result: Record<string, any> = {};
                        Object.entries(obj || {}).forEach(([key, value]) => {
                            if (value === undefined || value === null) {
                                result[key] = "";
                            } else {
                                result[key] = value;
                            }
                        });
                        return result;
                    };

                    console.log("token: ", "Bearer " + token)
                    const sanitized = sanitizePayloadToEmptyStrings(contactData as unknown as Record<string, any>);
                    // Normalizar teléfonos antes de enviar
                    sanitized.contact_phone = sanitizeClPhone(sanitized.contact_phone);
                    sanitized.phone = sanitizeClPhone(sanitized.phone || sanitized.contact_phone);
                    console.log("payload: ", {
                        address_name: sanitized.address_name,
                        address_number: sanitized.address_number,
                        address_street: sanitized.address_street,
                        commune: sanitized.commune,
                        house_apartment: sanitized.house_apartment || "",
                        idAddress: sanitized.idAddress,
                        idAddress_list: sanitized.idAddress_list,
                        // mínimos requeridos adicionales
                        contact_name: sanitized.contact_name,
                        contact_lastName: sanitized.contact_lastName,
                        contact_nid: sanitized.contact_nid,
                        contact_phone: sanitized.contact_phone,
                        contact_email: sanitized.contact_email,
                        phone: sanitized.phone,
                        postalCode_commune: "",
                        postalCode: sanitized.postalCode,
                        reference: sanitized.reference || "",
                        latitude: "",
                        longitude: ""
                    })
                    const response = await axios.put(
                        (process.env.EXPO_PUBLIC_API_URL || "") + "/address/contact",
                        {
                            address_name: sanitized.address_name,
                            address_number: sanitized.address_number,
                            address_street: sanitized.address_street,
                            commune: sanitized.commune,
                            house_apartment: sanitized.house_apartment || "",
                            idAddress: sanitized.idAddress,
                            idAddress_list: sanitized.idAddress_list,
                            // mínimos requeridos adicionales
                            contact_name: sanitized.contact_name,
                            contact_lastName: sanitized.contact_lastName,
                            contact_nid: sanitized.contact_nid,
                            contact_phone: sanitized.contact_phone,
                            contact_email: sanitized.contact_email,
                            phone: sanitized.phone,
                            postalCode_commune: "",
                            postalCode: sanitized.postalCode,
                            reference: sanitized.reference || "",
                            latitude: "",
                            longitude: ""
                        },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: "Bearer " + token,
                            },
                        }
                    );
                    // Tras actualizar en backend, refrescamos la lista completa para evitar
                    // desajustes de tipos/propiedades entre el payload y el tipo Contact
                    try {
                        await get().getContacts();
                    } catch (_) {
                        // si falla el refresco, continuamos y dejamos loading=false igualmente
                    }
                    set({ loading: false, error: null });
                } catch (error) {
                    console.error("Error al actualizar contacto:", error);
                    set({
                        loading: false,
                        error: error instanceof Error ? error.message : "Error desconocido",
                    });
                }
            },

            // PUT /address/favorite/contact (Set favorite contact)
            setFavoriteContact: async (id_address: number) => {
                set({ loading: true, error: null });
                try {
                    const token = useAuthStore.getState().token;
                    const response = await axios.put(
                        (process.env.EXPO_PUBLIC_API_URL || "") + "/address/favorite/contact",
                        { id_address },
                        {
                            headers: {
                                "Content-Type": "application/json",
                                Authorization: "Bearer " + token,
                            },
                        }
                    );
                    const json = response.data;
                    const { contacts, contactLists } = parseContactsResponse(json);
                    set({ contacts, contactLists, loading: false, error: null });
                } catch (err) {
                    console.error("Error al establecer contacto favorito:", err);
                    set({
                        loading: false,
                        error: err instanceof Error ? err.message : "Error desconocido",
                    });
                }
            },

            // DELETE /address (Contact)
            deleteContact: async (id_address: number | string) => {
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

                    // Si la API responde con el mismo body del GET de contactos
                    const { contacts, contactLists } = parseContactsResponse(json);
                    if (contacts.length > 0 || contactLists.length > 0) {
                        set({ contacts, contactLists, loading: false, error: null });
                    } else {
                        // Fallback: filtrar localmente en caso de formato inesperado
                        set((state) => ({
                            contacts: state.contacts.filter((c) => String(c.id) !== String(id_address)),
                            contactLists: state.contactLists,
                            loading: false,
                            error: null,
                        }));
                    }
                } catch (error) {
                    console.error("Error al eliminar contacto:", error);
                    set({
                        loading: false,
                        error: error instanceof Error ? error.message : "Error desconocido",
                    });
                }
            },

            clearContacts: () =>
                set(() => ({
                    contacts: [],
                    contactLists: [],
                    loading: false,
                    error: null,
                })),
        }),
        {
            name: "contacts",
            storage: createJSONStorage(() => SecureStorage),
        }
    )
);

export default useContactsStore;
