export function formatRegion(city) {
  return [city.admin1, city.country].filter(Boolean).join(', ');
}

// La API entrega en hora local de la ciudad
export function formatTime(iso) {
  return iso ? iso.slice(11, 16) : '--:--';
}

export function formatNumber(value) {
  return value.toLocaleString('es-CO', { maximumFractionDigits: 1 });
}

