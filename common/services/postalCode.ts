import useAuthStore from "@/stores/auth/auth";

const BASE_URL = "https://dev-mwmicartero.correos.cl";

/**
 * Obtiene el Código Postal para una dirección específica.
 * Construye la URL: /address/zipcode/{comuna}/{calle}/{numero}
 * y envía el token Bearer almacenado en el auth store.
 */
export async function getPostalCode(
  comuna: string,
  calle: string,
  numero: string | number
) {
  const token = useAuthStore.getState().token;

  const path = [comuna, calle, String(numero)]
    .map((s) => encodeURIComponent(String(s).trim()))
    .join("/");

  const url = `${BASE_URL}/address/zipcode/${path}`;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const resp = await fetch(url, {
    method: "GET",
    headers,
  });

  // Intentamos parsear JSON; si falla, devolvemos el texto crudo
  let data: any = null;
  try {
    data = await resp.json();
  } catch (e) {
    try {
      data = await resp.text();
    } catch (_) {
      data = null;
    }
  }

  if (!resp.ok) {
    const message = typeof data === "string" ? data : JSON.stringify(data);
    const error = new Error(`Error ${resp.status} al obtener código postal: ${message}`);
    // Adjuntamos detalles para manejo aguas arriba
    // @ts-ignore
    error.status = resp.status;
    // @ts-ignore
    error.response = data;
    throw error;
  }

  return data;
}

/**
 * Alias para cubrir el nombre solicitado en el issue (getPostaCode).
 * Mantiene compatibilidad con los consumidores existentes que usan getPostalCode.
 */
export const getPostaCode = getPostalCode;

/**
 * Extrae el código postal desde una respuesta flexible.
 * Dado que la forma exacta puede variar, buscamos en varias claves comunes.
 */
export function extractPostalCode(resp: any): string | null {
  if (resp == null) return null;

  // Si la respuesta viene envuelta
  const candidate = typeof resp === "object" && resp !== null ? resp : {};

  const keys = [
    "codigoPostal",
    "codigo_postal",
    "postalCode",
    "postal_code",
    "zipcode",
    "zipCode",
    "cpostal",
    "code",
  ];

  for (const k of keys) {
    const value = deepGet(candidate, k);
    if (isValidPostalCode(value)) return String(value);
  }

  // Buscar en arreglos comunes
  if (Array.isArray(candidate)) {
    for (const item of candidate) {
      const found = extractPostalCode(item);
      if (found) return found;
    }
  }

  // Buscar en propiedades data/result
  const fallbacks = [candidate.data, candidate.result, candidate.payload, candidate.response];
  for (const fb of fallbacks) {
    const found = extractPostalCode(fb);
    if (found) return found;
  }

  return null;
}

function deepGet(obj: any, dottedKey: string): any {
  if (!obj || typeof obj !== "object") return undefined;
  // también considerar posibles anidamientos simples
  const candidates = [dottedKey, dottedKey.replace(/_/g, ".")];
  for (const cand of candidates) {
    const parts = cand.split(".");
    let cur: any = obj;
    let ok = true;
    for (const p of parts) {
      if (cur && typeof cur === "object" && p in cur) {
        cur = cur[p];
      } else {
        ok = false;
        break;
      }
    }
    if (ok) return cur;
  }
  return undefined;
}

function isValidPostalCode(value: any): boolean {
  if (value == null) return false;
  const s = String(value).trim();
  if (!s) return false;
  // Chile: usualmente 7 dígitos (sin guión) o 4+3 (con guión); aceptamos dígitos y guión
  return /^[0-9\-]{5,10}$/.test(s) || /^[0-9]{7}$/.test(s);
}
