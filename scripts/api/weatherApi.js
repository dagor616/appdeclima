import { URL_PRONOSTICO, VARIABLES_CLIMA_ACTUAL } from '../config.js';

export async function fetchForecast(latitud, longitud, unit) {
  const params = new URLSearchParams({
    latitude: latitud,
    longitude: longitud,
    current: VARIABLES_CLIMA_ACTUAL,
    daily: 'sunrise,sunset',
    temperature_unit: unit,
    // "auto" devuelve las horas en la zona horaria de la ciudad (por defecto vienen en GMT)
    timezone: 'auto',
    forecast_days: 1,
  });
  const response = await fetch(`${URL_PRONOSTICO}?${params}`);
  if (!response.ok) throw new Error(`Forecast HTTP ${response.status}`);
  return response.json();
}
