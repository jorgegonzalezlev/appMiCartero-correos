/**
 * Valida un RUT chileno basándose en el algoritmo de Módulo 11.
 * Soporta formatos con o sin puntos y guion.
 */
export function validateRut(rut: string): boolean {
    if (!rut || typeof rut !== 'string') return false;

    // Limpiar el RUT de puntos, guiones y espacios
    const cleaned = rut.replace(/[^0-9kK]/g, '').toUpperCase();
    
    // El RUT debe tener entre 8 y 9 caracteres (7 u 8 dígitos + DV)
    if (cleaned.length < 8 || cleaned.length > 9) return false;

    const dv = cleaned.slice(-1);
    const body = cleaned.slice(0, -1);

    // Calcular dígito verificador esperado
    let sum = 0;
    let multiplier = 2;

    for (let i = body.length - 1; i >= 0; i--) {
        sum += parseInt(body[i], 10) * multiplier;
        multiplier = multiplier === 7 ? 2 : multiplier + 1;
    }

    const expectedRes = 11 - (sum % 11);
    let expectedDv = '';
    
    if (expectedRes === 11) {
        expectedDv = '0';
    } else if (expectedRes === 10) {
        expectedDv = 'K';
    } else {
        expectedDv = expectedRes.toString();
    }

    return dv === expectedDv;
}

/**
 * Formatea un RUT a XX.XXX.XXX-X
 */
export function formatRut(rut: string): string {
    if (!rut) return '';
    const cleaned = rut.replace(/[^0-9kK]/g, '').toUpperCase();
    if (cleaned.length === 0) return '';
    
    const dv = cleaned.slice(-1);
    const bodyRaw = cleaned.slice(0, -1).replace(/[^0-9]/g, '');
    const bodyWithDots = bodyRaw.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    
    if (bodyWithDots.length === 0) return dv;
    return `${bodyWithDots}-${dv}`;
}
