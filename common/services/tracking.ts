import useAuthStore from "@/stores/auth/auth";

const BASE_URL = "https://dev-mwmicartero.correos.cl";

export type TrackingItem = {
  _uuid: string;
  _originalUuid?: string;
  _id: number;
  _rutCliente: string;
  _originalRutCliente?: string;
  _codigoSeguimiento: string;
  _originalCodigoSeguimiento?: string;
  _descripcion: string;
  _originalDescripcion?: string;
  _modoIngreso: string;
  _originalModoIngreso?: string;
  _fecha: string; // dd/MM/yyyy
  _codigo?: string;
  _codigoTransaccion: string;
  _columnBitmask?: number;
  _cachedModel?: boolean;
  _new?: boolean;
};

export type SaveTrackingPayload = {
  alias: string;
  trackingNumber: string;
  date: string; // dd/MM/yyyy
  reference?: string;
};

export type SaveTrackingResponse = {
  mensaje?: string;
  message?: string;
};

export type DeleteTrackingResponse = {
  msg?: string;
  mensaje?: string;
};

export type TrackingDetailResponse = any; // estructura flexible según API

function getAuthHeaders(): Record<string, string> {
  const token = useAuthStore.getState().token;
  const headers: Record<string, string> = { Accept: "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return headers;
}

async function parseResponse(resp: Response): Promise<any> {
  try {
    const text = await resp.text();
    try {
      return text ? JSON.parse(text) : null;
    } catch {
      return text;
    }
  } catch {
    return null;
  }
}

export async function getTrackings(page = 1, size = 100): Promise<TrackingItem[]> {
  const url = `${BASE_URL}/tracking/list/${encodeURIComponent(String(page))}/${encodeURIComponent(String(size))}`;
  const resp = await fetch(url, { method: "GET", headers: getAuthHeaders() });
  const data = await parseResponse(resp);
  if (!resp.ok) {
    const message = typeof data === "string" ? data : JSON.stringify(data);
    const err = new Error(`Error ${resp.status} al obtener trackings: ${message}`);
    // @ts-ignore
    err.status = resp.status;
    // @ts-ignore
    err.response = data;
    throw err;
  }
  return (Array.isArray(data) ? data : []) as TrackingItem[];
}

export async function saveTracking(payload: SaveTrackingPayload): Promise<{ status: number; data: SaveTrackingResponse }> {
  const url = `${BASE_URL}/tracking`;
  const headers = { ...getAuthHeaders(), "Content-Type": "application/json" };
  const resp = await fetch(url, { method: "POST", headers, body: JSON.stringify(payload) });
  const data = (await parseResponse(resp)) as SaveTrackingResponse;
  console.log(data)
  return { status: resp.status, data };
}

export async function deleteTracking(trackingNumber: string): Promise<{ status: number; data: DeleteTrackingResponse }> {
  const safe = encodeURIComponent(trackingNumber.trim());
  const url = `${BASE_URL}/tracking/${safe}`;
  const resp = await fetch(url, { method: "DELETE", headers: getAuthHeaders() });
  const data = (await parseResponse(resp)) as DeleteTrackingResponse;
  return { status: resp.status, data };
}

export async function getDetailTracking(trackingNumber: string): Promise<TrackingDetailResponse> {
  const safe = encodeURIComponent(trackingNumber.trim());
  const url = `${BASE_URL}/tracking/status/${safe}`;
  const resp = await fetch(url, { method: "GET", headers: getAuthHeaders() });
  const data = await parseResponse(resp);
  if (!resp.ok) {
    const message = typeof data === "string" ? data : JSON.stringify(data);
    const err = new Error(`Error ${resp.status} al obtener detalle del tracking: ${message}`);
    // @ts-ignore
    err.status = resp.status;
    // @ts-ignore
    err.response = data;
    throw err;
  }
  return data;
}
