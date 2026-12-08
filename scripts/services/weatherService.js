import { UNKNOWN_WEATHER, WEATHER_CODES } from '../config.js';
import { fetchForecast } from '../api/weatherApi.js';

export function describeWeather(code) {
  return WEATHER_CODES[code] ?? UNKNOWN_WEATHER;
}
export function isDaytime(now, sunrise, sunset, isDayFlag) {
  if (!sunrise || !sunset) return isDayFlag === 1;
  return now >= sunrise && now < sunset;
}

export async function getWeather(city, unit) {
  const data = await fetchForecast(city.latitude, city.longitude, unit);
  const { current, daily } = data;
  if (!current || !daily) throw new Error('Respuesta incompleta de la API');

  const sunrise = daily.sunrise?.[0];
  const sunset = daily.sunset?.[0];
  return {
    temperature: current.temperature_2m,
    windSpeed: current.wind_speed_10m,
    windUnit: data.current_units.wind_speed_10m,
    description: describeWeather(current.weather_code),
    time: current.time,
    sunrise,
    sunset,
    isDay: isDaytime(current.time, sunrise, sunset, current.is_day),
  };
}
