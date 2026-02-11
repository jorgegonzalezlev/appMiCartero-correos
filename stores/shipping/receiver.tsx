import { createMMKV } from "react-native-mmkv";
import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";

// MMKV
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

type State = {
  receiverName: string;
  receiverRut: string;
  receiverEmail: string;
};

type Actions = {
  setReceiver: (name: string, rut: string, email: string) => void;
  clearReceiver: () => void;
};

const useReceiverStore = create<State & Actions>()(
  persist(
    (set) => ({
      receiverName: "",
      receiverRut: "",
      receiverEmail: "",
      setReceiver: (name: string, rut: string, email: string) =>
        set({ receiverName: name, receiverRut: rut, receiverEmail: email }),
      clearReceiver: () => set({ receiverName: "", receiverRut: "", receiverEmail: "" }),
    }),
    {
      name: "shipping.receiver",
      storage: createJSONStorage(() => SecureStorage),
    }
  )
);

export default useReceiverStore;
