import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type Address = {
  id: number;
  direccion: string;
};

type PredictAddressesResponse = {
  address?: Address[];
};

export type UsePredictAddressesOptions = {
  /** Minimum chars required in `address` to trigger the request. Default: 2 */
  minChars?: number;
  /** Debounce time in ms. Default: 300 */
  debounceMs?: number;
  /** If false, disables automatic fetching on params changes. Default: true */
  enabled?: boolean;
  /** Optional base URL in case the host changes/env. */
  baseUrl?: string;
};

export type UsePredictAddressesResult = {
  addresses: Address[];
  loading: boolean;
  error: unknown;
  /** Manually trigger a fetch. If params provided they will be used instead of current values. */
  refetch: (commune?: string, address?: string) => Promise<Address[]>;
};

/**
 * Hook to fetch address predictions.
 *
 * Example:
 * const { addresses, loading, error } = usePredictAddresses(commune, address);
 */
export function usePredictAddresses(
  commune: string,
  address: string,
  options: UsePredictAddressesOptions = {}
): UsePredictAddressesResult {
  const {
    minChars = 2,
    debounceMs = 300,
    enabled = true,
    baseUrl = 'https://dev-mwmicartero.correos.cl',
  } = options;

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const abortRef = useRef<AbortController | null>(null);
  const debouncedRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const performFetch = useCallback(async (rawCommune: string, rawAddress: string): Promise<Address[]> => {
    const c = (rawCommune ?? '').trim();
    const a = (rawAddress ?? '').trim();
    if (!enabled || c.length === 0 || a.length < minChars) {
      setAddresses([]);
      setLoading(false);
      setError(null);
      return [];
    }

    // cancel any previous request
    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    const communeUpper = c.toUpperCase();
    const addressUpper = a.toUpperCase();

    console.log('Fetching predictions for commune:', communeUpper, 'address:', addressUpper);
    const url = `${baseUrl}/address/predict/addresses/${encodeURIComponent(communeUpper)}/${encodeURIComponent(addressUpper)}`;

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data: PredictAddressesResponse = await res.json();
      const list = Array.isArray(data?.address) ? data.address! : [];
      setAddresses(list);
      return list;
    } catch (e) {
      // ignore abort errors
      if ((e as any)?.name === 'AbortError') {
        return [];
      }
      setError(e);
      setAddresses([]);
      return [];
    } finally {
      setLoading(false);
    }
  }, [baseUrl, enabled, minChars]);

  const refetch = useCallback((c?: string, a?: string) => performFetch(c ?? commune, a ?? address), [performFetch, commune, address]);

  useEffect(() => {
    if (!enabled) return;

    if (debouncedRef.current) clearTimeout(debouncedRef.current);
    debouncedRef.current = setTimeout(() => {
      void performFetch(commune, address);
    }, debounceMs);

    return () => {
      if (debouncedRef.current) clearTimeout(debouncedRef.current);
      if (abortRef.current) abortRef.current.abort();
    };
  }, [commune, address, debounceMs, enabled, performFetch]);

  return useMemo(() => ({ addresses, loading, error, refetch }), [addresses, loading, error, refetch]);
}

export default usePredictAddresses;
