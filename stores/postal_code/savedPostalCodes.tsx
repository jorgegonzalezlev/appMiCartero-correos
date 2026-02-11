import { createMMKV } from 'react-native-mmkv';
import { create } from 'zustand';

interface PostalCodeItem {
    _uuid: string;
    _originalUuid: string;
    _id: number;
    _userId: number;
    _originalUserId: number;
    _setOriginalUserId: boolean;
    _comuna: string;
    _originalComuna: string;
    _calle: string;
    _numero: string;
    _codigoPostal: string;
    _alias: string;
    _esFavorito: boolean;
    _columnBitmask: number;
    _cachedModel: boolean;
    _new: boolean;
}

interface SavedPostalCodesState {
    savedPostalCodes: PostalCodeItem[];
    lastFetched: number | null;
    setSavedPostalCodes: (codes: PostalCodeItem[]) => void;
    clearSavedPostalCodes: () => void;
    shouldRefetch: () => boolean;
}

// MMKV storage instance
const storage = createMMKV({
    id: 'saved-postal-codes-storage',
    encryptionKey: 'postal-codes-key-2025'
});

// Cache duration: 5 minutes
const CACHE_DURATION = 5 * 60 * 1000;

const useSavedPostalCodesStore = create<SavedPostalCodesState>((set, get) => ({
    savedPostalCodes: (() => {
        try {
            const stored = storage.getString('savedPostalCodes');
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    })(),
    
    lastFetched: (() => {
        try {
            return storage.getNumber('lastFetched') || null;
        } catch {
            return null;
        }
    })(),

    setSavedPostalCodes: (codes: PostalCodeItem[]) => {
        const now = Date.now();
        storage.set('savedPostalCodes', JSON.stringify(codes));
        storage.set('lastFetched', now);
        set({ 
            savedPostalCodes: codes,
            lastFetched: now
        });
    },

    clearSavedPostalCodes: () => {
        storage.remove('savedPostalCodes');
        storage.remove('lastFetched');
        set({ 
            savedPostalCodes: [],
            lastFetched: null
        });
    },

    shouldRefetch: () => {
        const { lastFetched } = get();
        if (!lastFetched) return true;
        return Date.now() - lastFetched > CACHE_DURATION;
    }
}));

export default useSavedPostalCodesStore;
export type { PostalCodeItem };
