// Limpia teléfonos chilenos eliminando el prefijo inicial "+56 9" (o variantes "+569"/"569") y todos los espacios,
// dejando solo los dígitos restantes.
export function sanitizeClPhone(input: any): string {
  if (input === undefined || input === null) return "";
  let s = String(input).trim();
  if (!s) return "";
  // eliminar espacios en todo el string
  s = s.replace(/\s+/g, "");
  // remover prefijo país +56 y el 9 inicial si viene pegado ("+569" o "569").
  // Nota: si venía como "+56 9", tras quitar espacios ya es "+569".
  s = s.replace(/^\+?56?/, "");
  // dejar sólo dígitos para el resto
  s = s.replace(/\D+/g, "");
  return s;
}
