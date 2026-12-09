import { CLIMA_DESCONOCIDO, CODIGOS_CLIMA } from '../config.js';
import { pedirCiudades } from '../api/ciudades.js';
import { pedirPronostico } from '../api/clima.js';

export async function buscarCiudades(nombre) {
    const resultados = await pedirCiudades(nombre.trim());
    return resultados.map((resultado) => ({
        id: resultado.id,
        nombre: resultado.name,
        region: resultado.admin1,
        pais: resultado.country,
        latitud: resultado.latitude,
        longitud: resultado.longitude,
    }));
}

export function describirClima(codigo) {
    return CODIGOS_CLIMA[codigo] ?? CLIMA_DESCONOCIDO;
}

// Las fechas ISO tienen formato fijo, por eso comparar texto equivale a comparar horas
export function esDeDia(ahora, amanecer, atardecer, banderaDia) {
    if (!amanecer || !atardecer) return banderaDia === 1;
    return ahora >= amanecer && ahora < atardecer;
}

export async function obtenerClima(ciudad, unidad) {
    const datos = await pedirPronostico(ciudad.latitud, ciudad.longitud, unidad);
    const { current, daily } = datos;
    if (!current || !daily) throw new Error('Respuesta incompleta de la API');

    const amanecer = daily.sunrise?.[0];
    const atardecer = daily.sunset?.[0];
    return {
        temperatura: current.temperature_2m,
        viento: current.wind_speed_10m,
        unidadViento: datos.current_units.wind_speed_10m,
        descripcion: describirClima(current.weather_code),
        hora: current.time,
        amanecer,
        atardecer,
        esDia: esDeDia(current.time, amanecer, atardecer, current.is_day),
    };
}
