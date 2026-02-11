import { useCallback, useMemo, useState } from "react";
import useAuthStore from "@/stores/auth/auth";
import useProfileStore from "@/stores/auth/profile";

type UseCambioCorreoOptions = {
  baseUrl?: string;
  token?: string; // Token para el servicio externo. Si no se pasa, se intentará usar el token del auth store.
  defaultEmail?: string; // Email por defecto. Si no se pasa, se intentará usar el del profile store.
};

type CambioCorreoResult<T = unknown> = {
  loading: boolean;
  error: string | null;
  data: T | null;
  // Valor de msg.keyTicket cuando viene en la respuesta
  keyTicket: string | null;
  // Ejecuta la llamada. Si no se entrega email aquí, se utilizará el default/resuelto del store.
  run: (emailOverride?: string) => Promise<{ ok: boolean; status: number; data: T | null; error: string | null }>;
};

/**
 * Hook para consumir el servicio GET:
 *   GET {baseUrl}/forms/email/{email}/cambio
 * con headers:
 *   - Content-Type: application/json
 *   - Authorization: Bearer <token>
 *
 * Por defecto usa:
 *   - baseUrl: https://dev-mwmicartero.correos.cl
 *   - token: tomado desde el auth store (si existe)
 *   - email: tomado desde el profile store (si existe)
 */
export default function useCambioCorreo<T = unknown>(options?: UseCambioCorreoOptions): CambioCorreoResult<T> {
  const authToken = useAuthStore((s) => s.token);
  const profileEmail = useProfileStore((s) => s.mail);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<T | null>(null);
  const [keyTicket, setKeyTicket] = useState<string | null>(null);

  const baseUrl = options?.baseUrl ?? "https://dev-mwmicartero.correos.cl";
  const token = options?.token ?? authToken;
  const defaultEmail = options?.defaultEmail ?? profileEmail;

  const urlFor = useCallback(
    (email: string) => `${baseUrl.replace(/\/$/, "")}/forms/email/${encodeURIComponent(email)}/cambio`,
    [baseUrl]
  );

  const run = useCallback<CambioCorreoResult<T>["run"]>(
    async (emailOverride?: string) => {
      const email = emailOverride || defaultEmail || "";
      if (!email) {
        const msg = "Email no disponible: provee un email al invocar run(email) o configura defaultEmail en el hook.";
        setError(msg);
        return { ok: false, status: 0, data: null, error: msg };
      }
      if (!token) {
        const msg = "Token no disponible: provee token en el hook o asegúrate de estar autenticado.";
        setError(msg);
        return { ok: false, status: 0, data: null, error: msg };
      }

      setLoading(true);
      setError(null);
      setData(null);
      setKeyTicket(null);

      try {
        const response = await fetch(urlFor(email), {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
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

        if (!response.ok) {
          const msg = typeof payload === "string" && payload ? payload : `Error HTTP ${response.status}`;
          setError(msg);
          setLoading(false);
          setKeyTicket(null);
          return { ok: false, status: response.status, data: null, error: msg };
        }

        setData(payload as T);
        // Extraer msg.keyTicket si existe
        try {
          const kt = (payload as any)?.msg?.keyTicket ?? null;
          setKeyTicket(typeof kt === "string" ? kt : null);
        } catch {
          setKeyTicket(null);
        }
        setLoading(false);
        return { ok: true, status: response.status, data: payload as T, error: null };
      } catch (e: any) {
        const msg = e?.message || "Error de red inesperado";
        setError(msg);
        setLoading(false);
        setKeyTicket(null);
        return { ok: false, status: 0, data: null, error: msg };
      }
    },
    [defaultEmail, token, urlFor]
  );

  return useMemo(() => ({ loading, error, data, keyTicket, run }), [loading, error, data, keyTicket, run]);
}
