import { useEffect, useMemo } from 'react';
import usePredictorStore from '@/stores/predictions/predictor';

export type Commune = {
  id: string;
  nombre: string;
};

export type UsePredictCommunesOptions = {
  /** Minimum chars required to trigger the request. Default: 2 */
  minChars?: number;
  /** If false, disables filtering. Default: true */
  enabled?: boolean;
};

export type UsePredictCommunesResult = {
  communes: Commune[];
  loading: boolean;
  error: unknown;
  /** Manually trigger a fetch. (No-op in store version, maintained for compatibility) */
  refetch: (q?: string) => Promise<Commune[]>;
};

/**
 * Hook to fetch commune predictions from the predictor store.
 *
 * Example:
 * const { communes, loading, error } = usePredictCommunes(comuna);
 */
export function usePredictCommunes(
  query: string,
  options: UsePredictCommunesOptions = {}
): UsePredictCommunesResult {
  const {
    minChars = 2,
    enabled = true,
  } = options;

  const { communes, loading, error, getCommunes } = usePredictorStore();

  useEffect(() => {
    if (communes.length === 0 && !loading) {
      getCommunes();
    }
  }, [communes.length, loading, getCommunes]);

  // Si la búsqueda no arroja resultados locales y hay query, intentamos pedir a la API
  useEffect(() => {
    const q = (query ?? '').trim();
    if (enabled && q.length >= minChars) {
      const hasLocalMatch = communes.some(c => 
        c.nombrePuge.toLowerCase().includes(q.toLowerCase()) ||
        c.iataPuge.toLowerCase().includes(q.toLowerCase())
      );
      
      if (!hasLocalMatch && !loading) {
        getCommunes(q);
      }
    }
  }, [query, enabled, minChars, communes, loading, getCommunes]);

  const filteredCommunes = useMemo(() => {
    const q = (query ?? '').trim().toLowerCase();
    if (!enabled || q.length < minChars) {
      return [];
    }

    return communes
      .filter((c) => 
        c.nombrePuge.toLowerCase().includes(q) || 
        c.iataPuge.toLowerCase().includes(q)
      )
      .map((c) => ({
        id: c.iataPuge,
        nombre: c.nombrePuge,
      }));
  }, [communes, query, enabled, minChars]);

  const refetch = async (q?: string) => {
    const searchQ = (q ?? query ?? '').trim();
    await getCommunes(searchQ);
    const lowerQ = searchQ.toLowerCase();
    return communes
        .filter((c) => 
          c.nombrePuge.toLowerCase().includes(lowerQ) ||
          c.iataPuge.toLowerCase().includes(lowerQ)
        )
        .map((c) => ({
          id: c.iataPuge,
          nombre: c.nombrePuge,
        }));
  };

  return useMemo(() => ({
    communes: filteredCommunes,
    loading,
    error,
    refetch
  }), [filteredCommunes, loading, error]);
}

export default usePredictCommunes;
