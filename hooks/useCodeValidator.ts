import { useCallback, useMemo, useState } from "react";
import useAuthStore from "@/stores/auth/auth";

export type UseCodeValidatorOptions = {
  baseUrl?: string; // Base URL del backend, por defecto apunta a dev
  token?: string;   // Token de autorización. Si no se provee, se utiliza el del auth store
};

export type CodeValidatorParams = {
  keyTicket: string;
  code: string | number; // El servicio espera "code" como string, aceptamos number para conveniencia
};

export type UseCodeValidatorResult<T = unknown> = {
  loading: boolean;
  error: string | null;
  data: T | null;
  run: (
    params: CodeValidatorParams
  ) => Promise<{ ok: boolean; status: number; data: T | null; error: string | null }>; // Ejecuta el POST
};

/**
 * Hook para consumir el servicio de validación de código
 *   POST {baseUrl}/configuration/code-validator
 * Body JSON:
 *   { "keyTicket": string, "code": string }
 * Headers:
 *   - Content-Type: application/json
 *   - Authorization: Bearer <token>
 */
export default function useCodeValidator<T = unknown>(
  options?: UseCodeValidatorOptions
): UseCodeValidatorResult<T> {
  const authToken = useAuthStore((s) => s.token);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);

  const baseUrl = (options?.baseUrl ?? "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");
  const token = options?.token ?? authToken;

  const url = `${baseUrl}/configuration/code-validator`;

  const run = useCallback<UseCodeValidatorResult<T>["run"]>(
    async ({ keyTicket, code }: CodeValidatorParams) => {
      // Validaciones mínimas
      if (!keyTicket) {
        const msg = "keyTicket es requerido";
        setError(msg);
        return { ok: false, status: 0, data: null, error: msg };
      }
      if (code === undefined || code === null || `${code}`.trim() === "") {
        const msg = "code es requerido";
        setError(msg);
        return { ok: false, status: 0, data: null, error: msg };
      }
      if (!token) {
        const msg = "Token no disponible: inicia sesión o provee token en el hook.";
        setError(msg);
        return { ok: false, status: 0, data: null, error: msg };
      }

      setLoading(true);
      setError(null);
      setData(null);

      try {
        const response = await fetch(url, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ keyTicket, code: `${code}` }),
        });

        const contentType = response.headers.get("content-type") || "";
        let payload: any = null;
        if (contentType.includes("application/json")) {
          try {
            payload = await response.json();
          } catch {
            // noop
          }
        } else {
          try {
            payload = await response.text();
          } catch {
            // noop
          }
        }

        // Solo considerar éxito cuando el status es 200 o 201
        const isSuccess = response.status === 200 || response.status === 201;
        if (!isSuccess) {
          const msg =
            typeof payload === "string" && payload
              ? payload
              : `Error HTTP ${response.status}`;
          setError(msg);
          setLoading(false);
          return { ok: false, status: response.status, data: null, error: msg };
        }

        setData(payload as T);
        setLoading(false);
        return { ok: true, status: response.status, data: payload as T, error: null };
      } catch (e: any) {
        const msg = e?.message || "Error de red inesperado";
        setError(msg);
        setLoading(false);
        return { ok: false, status: 0, data: null, error: msg };
      }
    },
    [token, url]
  );

  return useMemo(() => ({ loading, error, data, run }), [loading, error, data, run]);
}
