import useAuthStore from "@/stores/auth/auth";
import { sanitizeClPhone } from "@/common/utils/phone";
import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

export const storage = createMMKV({
    id: 'correos.default',
    encryptionKey: 'Correos_2025'
})

// Configuración de almacenamiento seguro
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

// Tipos para el estado y las acciones
type State = {
    name: string,
    last_name: string,
    user_id: number,
    mail: string,
    partner?: {
        acceptedVisualization?: boolean,
        active?: boolean,
        shippingQuantity?: string,
        facebookBusiness?: string,
        creationDate?: string,
        modificationDate?: string,
        id?: number,
        agreementId?: number,
        instagramBusiness?: string,
        contactEmail?: string,
        businessName?: string,
        receiveInformation?: boolean,
        receivePartnerInformation?: boolean,
        businessCategory?: string,
        businessTaxId?: string,
        termsAndConditions?: boolean,
        businessUrl?: string,
        userId?: number,
        uuid?: string
    },
    image: string,
    doc: string,
    phone: number,
    first_login: boolean,
    loading: boolean
};

type Actions = {
    getProfile: () => void;
    clearProfile: () => void;
    setFirstLogin: () => void;
    updateUser: (payload: { names: string; surnames: string; phone: string }) => Promise<boolean>;
};

function mappedApplications(applications: any[]) {
    return applications.map((app: any) => ({
        id_app: app.APLI_ID,
        description_app: app.APLI_DESCRIPCION,
        name_app: app.APLI_NOMBRE,
        status_app: app.APLI_ESTADO,
    })) || [];
}

// Implementación del store de Zustand
const useProfileStore = create<State & Actions>()(
    persist(
        (set) => ({
            name: "",
            last_name: "",
            user_id: 0,
            mail: "",
            image: "",
            doc: "",
            phone: 0,
            first_login: true,
            loading: false,

            setFirstLogin: () => set({first_login: false}),
            updateUser: async ({ names, surnames, phone }) => {
                try {
                    set({ loading: true });
                    const sanitizedPhone = sanitizeClPhone(phone);
                    const response = await fetch(process.env.EXPO_PUBLIC_API_URL + '/user/update', {
                        method: 'POST',
                        headers: {
                            Accept: 'application/json',
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + useAuthStore.getState().token,
                        },
                        body: JSON.stringify({
                            names,
                            surnames,
                            phone: sanitizedPhone,
                        }),
                    });

                    if (!response.ok) {
                        console.error('Error en updateUser:', response.status, await response.text());
                        set({ loading: false });
                        return false;
                    }

                    // Si el backend retorna JSON, opcionalmente podríamos leerlo
                    // const json = await response.json();

                    // Refrescar perfil desde backend para mantener estado consistente
                    await (useProfileStore.getState().getProfile as any)();
                    set({ loading: false });
                    return true;
                } catch (e) {
                    console.error('Excepción en updateUser:', e);
                    set({ loading: false });
                    return false;
                }
            },
            getProfile: async () => {
                set({loading: true})
                console.log('Bearer ' + useAuthStore.getState().token)
                const response = await fetch(process.env.EXPO_PUBLIC_API_URL + '/user/profile', {
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + useAuthStore.getState().token,
                    }
                }).then(response => response.json())
                    .then(json => {
                        return json;
                    })
                    .catch(error => {
                        console.error(error);
                    });
                console.log("Respuesta del servidor: ", response);
                    set(()=>(
                        {
                            name: response.nombre,
                            last_name: response.apellido,
                            user_id: response.id_usuario,
                            mail: response.correo,
                            image: response.imagen,
                            doc: response.numeroDocumento,
                            phone: response.telefono,
                            partner: {
                                acceptedVisualization: response.emprendedor.aceptoVisualizacion,
                                active: response.emprendedor.activo,
                                shippingQuantity: response.emprendedor.cantidadEnvios,
                                facebookBusiness: response.emprendedor.facebookEmprendimiento,
                                creationDate: response.emprendedor.fechaCreacion,
                                modificationDate: response.emprendedor.fechaModificacion,
                                id: response.emprendedor.idConvenio,
                                agreementId: response.emprendedor.id_contrato,
                                instagramBusiness: response.emprendedor.instagramEmprendimiento,
                                contactEmail: response.emprendedor.mailContacto,
                                businessName: response.emprendedor.nombreEmprendimiento,
                                receiveInformation: response.emprendedor.recibirInformacion,
                                receivePartnerInformation: response.emprendedor.recibirInformacionAliado,
                                businessCategory: response.emprendedor.rubroEmprendimiento,
                                businessTaxId: response.emprendedor.rutEmprendimiento,
                                termsAndConditions: response.emprendedor.terminosCondiciones,
                                businessUrl: response.emprendedor.urlEmprendimiento,
                                userId: response.emprendedor.userId,
                                uuid: response.emprendedor.uuid,
                            },
                            loading: false
                        }
                    ))
            },
            clearProfile: () =>
                set(() => ({
                    name: "",
                    last_name: "",
                    user_id: 0,
                    mail: "",
                    image: "",
                    doc: "",
                    phone: 0,
                    partner: {}
                })),
        }),
        {
            name: "auth",
            storage: createJSONStorage(() => SecureStorage),
        }
    )
);

export default useProfileStore;
function clearAllLocalStores() {
    throw new Error("Function not implemented.");
}

