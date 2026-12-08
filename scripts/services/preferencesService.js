import { DEFAULT_UNIT, STORAGE_KEYS, UNITS } from '../config.js';
import { readJSON, writeJSON } from '../utils/storage.js';

export function getUnit() {
  const unit = readJSON(STORAGE_KEYS.unit, DEFAULT_UNIT);
  return unit in UNITS ? unit : DEFAULT_UNIT;
}

export function setUnit(unit) {
  writeJSON(STORAGE_KEYS.unit, unit);
}
