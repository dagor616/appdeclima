export const URL_GEOCODIFICACION = 'https://geocoding-api.open-meteo.com/v1/search';
export const URL_PRONOSTICO = 'https://api.open-meteo.com/v1/forecast';
export const VARIABLES_CLIMA_ACTUAL = 'temperature_2m,weather_code,wind_speed_10m,is_day';

export const MINIMO_CARACTERES = 2;
export const MAXIMO_HISTORIAL = 5;
export const CLAVE_HISTORIAL = 'historial';
export const CLAVE_UNIDAD = 'unidad';

export const SIMBOLOS_UNIDAD = { celsius: '°C', fahrenheit: '°F' };

export const MENSAJES = {
    consultaCorta: 'Escribe al menos 2 caracteres.',
    ciudadNoEncontrada: 'No se encontró ninguna ciudad con ese nombre.',
    errorApi: 'No fue posible obtener el clima. Intenta de nuevo.',
    cargando: 'Cargando información del clima...',
};

export const CLIMA_DESCONOCIDO = 'Estado del clima desconocido';
export const CODIGOS_CLIMA = {
    0: 'Cielo despejado', 1: 'Mayormente despejado', 2: 'Parcialmente nublado', 3: 'Nublado',
    45: 'Niebla', 48: 'Niebla',
    51: 'Llovizna ligera', 53: 'Llovizna moderada', 55: 'Llovizna intensa',
    56: 'Llovizna helada ligera', 57: 'Llovizna helada intensa',
    61: 'Lluvia ligera', 63: 'Lluvia moderada', 65: 'Lluvia fuerte',
    66: 'Lluvia helada ligera', 67: 'Lluvia helada fuerte',
    71: 'Nevada ligera', 73: 'Nevada moderada', 75: 'Nevada fuerte', 77: 'Granos de nieve',
    80: 'Chubascos ligeros', 81: 'Chubascos moderados', 82: 'Chubascos violentos',
    85: 'Chubascos de nieve ligeros', 86: 'Chubascos de nieve fuertes',
    95: 'Tormenta eléctrica',
    96: 'Tormenta eléctrica con granizo ligero', 99: 'Tormenta eléctrica con granizo fuerte',
};
