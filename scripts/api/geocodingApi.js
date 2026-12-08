import { GEOCODING_URL } from '../config.js';

export async function fetchCities(name) {
  const params = new URLSearchParams({ name, count: 10, language: 'es', format: 'json' });
  const response = await fetch(`${GEOCODING_URL}?${params}`);
  if (!response.ok) throw new Error(`Geocoding HTTP ${response.status}`);
  const data = await response.json();
  // Sin coincidencias la API omite "results" en vez de devolver un arreglo vacío
  return data.results ?? [];
}
