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
  destinationCommune: string;
  destinationStreetNumber: string;
};

type Actions = {
  setDestination: (commune: string, streetNumber: string) => void;
  clearDestination: () => void;
};

const useDestinationStore = create<State & Actions>()(
  persist(
    (set) => ({
      destinationCommune: "",
      destinationStreetNumber: "",
      setDestination: (commune: string, streetNumber: string) =>
        set({ destinationCommune: commune, destinationStreetNumber: streetNumber }),
      clearDestination: () => set({ destinationCommune: "", destinationStreetNumber: "" }),
    }),
    {
      name: "shipping.destination",
      storage: createJSONStorage(() => SecureStorage),
    }
  )
);

export default useDestinationStore;
