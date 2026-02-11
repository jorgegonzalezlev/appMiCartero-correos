import { create } from 'zustand';

// Tipos del estado del asistente (wizard) para agregar contacto
export type DocumentType = 'RUT' | 'PASSPORT' | string;

type State = {
  // Paso 1 - datos del contacto/alias
  alias: string;
  contact_name: string;
  contact_lastName: string;
  contact_email: string;
  contact_nid: string; // documento (según documentType)
  contact_phone: string;
  documentType: DocumentType;

  // Paso 2 - dirección
  region?: string;
  commune: string;
  address_street: string;
  address_number: string;
  house_apartment?: string;
  reference?: string;
  postalCode?: string;
};

type Actions = {
  // Setter genérico para cualquier campo del wizard
  setField: <K extends keyof State>(key: K, value: State[K]) => void;
  // Permite setear varios campos de una sola vez
  setFields: (partial: Partial<State>) => void;
  // Resetea el wizard a sus valores iniciales
  reset: () => void;
};

const initialState: State = {
  alias: '',
  contact_name: '',
  contact_lastName: '',
  contact_email: '',
  contact_nid: '',
  contact_phone: '',
  documentType: 'RUT',

  region: '',
  commune: '',
  address_street: '',
  address_number: '',
  house_apartment: '',
  reference: '',
  postalCode: '',
};

const useAddContactWizard = create<State & Actions>((set) => ({
  ...initialState,
  setField: (key, value) =>
    set(() => ({ [key]: value } as unknown as Partial<State>)),
  setFields: (partial) => set(() => ({ ...partial })),
  reset: () => set(() => ({ ...initialState })),
}));

export default useAddContactWizard;
