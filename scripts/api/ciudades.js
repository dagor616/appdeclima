import { URL_GEOCODIFICACION } from '../config.js';

export async function pedirCiudades(nombre) {
    const parametros = new URLSearchParams({ name: nombre, count: 10, language: 'es', format: 'json' });
    const respuesta = await fetch(`${URL_GEOCODIFICACION}?${parametros}`);
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status} en geocodificación`);

    const datos = await respuesta.json();
    // Si no hay coincidencias la API no envía "results"
    return datos.results ?? [];
}
