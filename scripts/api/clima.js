import { URL_PRONOSTICO, VARIABLES_CLIMA_ACTUAL } from '../config.js';

export async function pedirPronostico(latitud, longitud, unidad) {
    const parametros = new URLSearchParams({
        latitude: latitud,
        longitude: longitud,
        current: VARIABLES_CLIMA_ACTUAL,
        daily: 'sunrise,sunset',
        temperature_unit: unidad,
        timezone: 'auto', // sin esta cosita las horas llegan en GMT(“Greenwich Mean Time = Tiempo medio de Greenwich”) y no en la hora local de la ciudad
        forecast_days: 1,
    });
    const respuesta = await fetch(`${URL_PRONOSTICO}?${parametros}`);
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status} en pronóstico`);
    return respuesta.json();
}
