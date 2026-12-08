export function formatearRegion(ciudad) {
    return [ciudad.region, ciudad.pais].filter(Boolean).join(', ');
}

// La API ya entrega la hora local, con Date se alteraría por la zona del navegador
export function formatearHora(fechaIso) {
    return fechaIso ? fechaIso.slice(11, 16) : '--:--';
}

export function formatearNumero(numero) {
    return numero.toLocaleString('es-CO', { maximumFractionDigits: 1 });
}
