import { MAX_HISTORY, STORAGE_KEYS } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

const isValidCity = (c) =>
  c && c.id != null && typeof c.name === 'string' &&
  Number.isFinite(c.latitude) && Number.isFinite(c.longitude);

export function getHistory() {
  const data = readJSON(STORAGE_KEYS.history, []);
  return Array.isArray(data) ? data.filter(isValidCity).slice(0, MAX_HISTORY) : [];
}

export function addToHistory(city) {
  const rest = getHistory().filter((c) => String(c.id) !== String(city.id));
  const list = [city, ...rest].slice(0, MAX_HISTORY);
  writeJSON(STORAGE_KEYS.history, list);
  return list;
}

export function removeFromHistory(id) {
  const list = getHistory().filter((c) => String(c.id) !== String(id));
  writeJSON(STORAGE_KEYS.history, list);
  return list;
}
