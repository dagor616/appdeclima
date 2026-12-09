import { CLAVE_HISTORIAL, CLAVE_UNIDAD, MAXIMO_HISTORIAL, SIMBOLOS_UNIDAD } from '../config.js';

// Si el dato no existe o está dañado se devuelve el valor por defecto
function leerJSON(clave, porDefecto) {
    try {
        const texto = localStorage.getItem(clave);
        return texto === null ? porDefecto : JSON.parse(texto);
    } catch {
        return porDefecto;
    }
}

function guardarJSON(clave, valor) {
    try {
        localStorage.setItem(clave, JSON.stringify(valor));
    } catch (error) {
        console.warn('No se pudo guardar', error);
    }
}

const esCiudadValida = (ciudad) =>
    ciudad && ciudad.id != null && typeof ciudad.nombre === 'string' &&
    Number.isFinite(ciudad.latitud) && Number.isFinite(ciudad.longitud);

export function obtenerHistorial() {
    const datos = leerJSON(CLAVE_HISTORIAL, []);
    return Array.isArray(datos) ? datos.filter(esCiudadValida).slice(0, MAXIMO_HISTORIAL) : [];
}

export function agregarAlHistorial(ciudad) {
    // Se quita si ya estaba y se pone de primera, así no hay duplicados
    const resto = obtenerHistorial().filter((ciudadGuardada) => String(ciudadGuardada.id) !== String(ciudad.id));
    const lista = [ciudad, ...resto].slice(0, MAXIMO_HISTORIAL);
    guardarJSON(CLAVE_HISTORIAL, lista);
    return lista;
}

export function eliminarDelHistorial(id) {
    const lista = obtenerHistorial().filter((ciudad) => String(ciudad.id) !== String(id));
    guardarJSON(CLAVE_HISTORIAL, lista);
    return lista;
}

export function obtenerUnidad() {
    const unidad = leerJSON(CLAVE_UNIDAD, 'celsius');
    return unidad in SIMBOLOS_UNIDAD ? unidad : 'celsius';
}

export function guardarUnidad(unidad) {
    guardarJSON(CLAVE_UNIDAD, unidad);
}
