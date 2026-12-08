import { MIN_QUERY_LENGTH } from '../config.js';
import { fetchCities } from '../api/geocodingApi.js';

export function isValidQuery(query) {
  return query.trim().length >= MIN_QUERY_LENGTH;
}

export async function searchCities(query) {
  const results = await fetchCities(query.trim());
  return results.map(({ id, name, admin1, country, latitude, longitude }) => (
    { id, name, admin1, country, latitude, longitude }
  ));
}
