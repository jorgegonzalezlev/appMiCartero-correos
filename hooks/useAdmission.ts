import useAuthStore from "@/stores/auth/auth";
import axios from "axios";
import { useState } from "react";

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");

export const useAdmission = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkAdmission = async (referencia: string, iataOrigen: string): Promise<boolean> => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${BASE_URL}/preadmission/admission`, {
        params: {
          referencia,
          iataOrigen,
        },
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Authorization: "Bearer " + useAuthStore.getState().token,
        },
      });

      // El requerimiento dice: "debe devolver un verdadero o falso dependiendo de la respuesta del servicio"
      // Asumimos que una respuesta exitosa (status 2xx) significa true.
      // Si el servicio devuelve algo específico en el body, se podría ajustar aquí.
      setLoading(false);
      return response.status >= 200 && response.status < 300;
    } catch (e: any) {
      console.error("Error checkAdmission:", e);
      setError(e?.message || "Error al validar la admisión");
      setLoading(false);
      return false;
    }
  };

  return {
    checkAdmission,
    loading,
    error,
  };
};

export default useAdmission;
