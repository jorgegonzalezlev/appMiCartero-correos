import { create } from "zustand";
import { StateStorage, createJSONStorage, persist } from "zustand/middleware";
import { createMMKV } from "react-native-mmkv";
import {
  getTrackings as apiGetTrackings,
  saveTracking as apiSaveTracking,
  deleteTracking as apiDeleteTracking,
  getDetailTracking as apiGetDetailTracking,
  type TrackingItem,
  type SaveTrackingPayload,
  type TrackingDetailResponse,
} from "@/common/services/tracking";

// MMKV Secure storage namespace for tracking
const mmkv = createMMKV({ id: "correos.tracking", encryptionKey: "Correos_app_2025_tracking" });

const SecureStorage: StateStorage = {
  getItem: async (name: string) => mmkv.getString(name) ?? null,
  setItem: async (name: string, value: string) => {
    mmkv.set(name, value);
  },
  removeItem: async (name: string) => {
    mmkv.remove(name);
  },
};

type State = {
  items: TrackingItem[];
  lastFetch: number | null;
  isLoading: boolean;
};

type Actions = {
  // cache helpers
  shouldRefetch: () => boolean;
  setItems: (items: TrackingItem[]) => void;
  clear: () => void;

  // API-backed actions
  fetchTrackings: (opts?: { page?: number; size?: number; force?: boolean }) => Promise<TrackingItem[]>;
  saveTracking: (payload: SaveTrackingPayload) => Promise<{ ok: boolean; status: number; data: any; items?: TrackingItem[] }>;
  deleteTracking: (trackingNumber: string) => Promise<{ ok: boolean; status: number; data: any; items?: TrackingItem[] }>;
  getDetailTracking: (trackingNumber: string) => Promise<TrackingDetailResponse>;
};

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

const useTrackingsStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      items: [],
      lastFetch: null,
      isLoading: false,

      setItems: (items: TrackingItem[]) =>
        set({ items, lastFetch: Date.now(), isLoading: false }),

      clear: () => set({ items: [], lastFetch: null, isLoading: false }),

      shouldRefetch: () => {
        const { lastFetch } = get();
        if (!lastFetch) return true;
        return Date.now() - lastFetch > CACHE_DURATION;
      },

      fetchTrackings: async ({ page = 1, size = 100, force = false } = {}) => {
        if (!force && !get().shouldRefetch()) {
          return get().items;
        }
        set({ isLoading: true });
        try {
          const list = await apiGetTrackings(page, size);
          set({ items: list, lastFetch: Date.now(), isLoading: false });
          return list;
        } catch (e) {
          set({ isLoading: false });
          throw e;
        }
      },

      saveTracking: async (payload: SaveTrackingPayload) => {
        const res = await apiSaveTracking(payload);
        const ok = res.status === 201; // según especificación del issue
        if (ok) {
          const items = await get().fetchTrackings({ force: true });
          return { ok, status: res.status, data: res.data, items };
        }
        return { ok, status: res.status, data: res.data };
      },

      deleteTracking: async (trackingNumber: string) => {
        const res = await apiDeleteTracking(trackingNumber);
        const ok = res.status === 200; // según especificación del issue
        if (ok) {
          const items = await get().fetchTrackings({ force: true });
          return { ok, status: res.status, data: res.data, items };
        }
        return { ok, status: res.status, data: res.data };
      },

      getDetailTracking: async (trackingNumber: string) => {
        return apiGetDetailTracking(trackingNumber);
      },
    }),
    {
      name: "trackingStore",
      storage: createJSONStorage(() => SecureStorage),
      partialize: (state) => ({ items: state.items, lastFetch: state.lastFetch }),
    }
  )
);

export default useTrackingsStore;
export type { TrackingItem, SaveTrackingPayload };
