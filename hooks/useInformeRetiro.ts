import useAuthStore from '@/stores/auth/auth';
import axios from 'axios';
import { useState } from 'react';
import { getPostalCode, extractPostalCode } from '@/common/services/postalCode';

export interface InformeRetiroParams {
  codigoAdmision: string;
  clienteRemitente: string;
  centroRemitente?: string;
  nombreRemitente: string;
  direccionRemitente: string;
  paisRemitente: string;
  codigoPostalRemitente: string;
  comunaRemitente: string;
  rutRemitente: string;
  personaContactoRemitente: string;
  telefonoContactoRemitente?: string;
  fechaRetiro: string;
  horaDesde: string;
  horaHasta: string;
  numeroBultos: string;
  volumen: string;
  tipoServicio?: string;
}

const BASE_URL = (process.env.EXPO_PUBLIC_API_URL || "https://dev-mwmicartero.correos.cl").replace(/\/$/, "");

export const useInformeRetiro = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const informaretiro = async (params: InformeRetiroParams): Promise<boolean> => {
    console.log("->BODY: ", params);
    setLoading(true);
    setError(null);
    try {
      // Si no viene el código postal, intentamos obtenerlo
      if (!params.codigoPostalRemitente || params.codigoPostalRemitente.trim() === "") {
        try {
          // Intentar extraer calle y número de la dirección
          // Formatos comunes: "Calle Nombre 123", "Calle Nombre #123", "Calle 123, Depto 4"
          const direccion = params.direccionRemitente.trim();
          const match = direccion.match(/(.*?)\s*#?(\d+)(.*)/);

          if (match) {
            const calle = match[1].trim();
            const numero = match[2].trim();
            const res = await getPostalCode(params.comunaRemitente, calle, numero);
            const cp = extractPostalCode(res);
            if (cp) {
              params.codigoPostalRemitente = cp;
              console.log("->Código Postal obtenido:", cp);
            }
          }
        } catch (cpError) {
          console.error("Error al intentar obtener código postal:", cpError);
          // Continuamos aunque falle la obtención del código postal
        }
      }

      const response = await axios.post(`${BASE_URL}/shipping/informaretiro`, params, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${useAuthStore.getState().token}`,
        },
      });

      return response.status === 200 || response.status === 201;
    } catch (err) {
      setError(err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { informaretiro, loading, error };
};
