import { useCallback, useMemo, useState } from "react";
import useAuthStore from "@/stores/auth/auth";

export type UseChangePasswordOptions = {
  baseUrl?: string; // Base URL del backend
  token?: string; // Token de autorización. Si no se provee, se utiliza el del auth store
};

export type UseChangePasswordResult = {
  loading: boolean;
  error: string | null;
  data: boolean | null; // true cuando la API responde 200/201
  run: (newPassword: string) => Promise<{ ok: boolean; status: number; data: boolean | null; error: string | null }>;
};

/**
 * Hook para consumir el servicio de cambio de contraseña
 *   POST {baseUrl}/user/password
 * Body JSON:
 *   { "newPassword": string }
 * Headers:
 *   - Content-Type: application/json
 *   - Authorization: Bearer <token>
 *
 * Devuelve true (data=true y ok=true) si el status HTTP es 200 o 201
 */
export default function useChangePassword(options?: UseChangePasswordOptions): UseChangePasswordResult {
  const authToken = useAuthStore((s) => s.token);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<boolean | null>(null);

  const baseUrl = (options?.baseUrl ?? "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");
  const token = options?.token ?? authToken;
  const url = `${baseUrl}/user/password`;

  const run = useCallback<UseChangePasswordResult["run"]>(
    async (newPassword: string) => {
      if (!newPassword || `${newPassword}`.trim() === "") {
        const msg = "La nueva contraseña es requerida";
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
          body: JSON.stringify({ newPassword }),
        });

        // Considerar éxito solo si el status es 200 o 201
        const isSuccess = response.status === 200 || response.status === 201;
        if (!isSuccess) {
          // Intentar obtener cuerpo de error
          let payload: any = null;
          const contentType = response.headers.get("content-type") || "";
          if (contentType.includes("application/json")) {
            try {
              payload = await response.json();
            } catch {}
          } else {
            try {
              payload = await response.text();
            } catch {}
          }
          const msg = typeof payload === "string" && payload ? payload : `Error HTTP ${response.status}`;
          setError(msg);
          setLoading(false);
          return { ok: false, status: response.status, data: null, error: msg };
        }

        setData(true);
        setLoading(false);
        return { ok: true, status: response.status, data: true, error: null };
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
