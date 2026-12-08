import { MESSAGES, UNITS } from '../config.js';
import { formatNumber, formatRegion, formatTime } from '../utils/format.js';

const $ = (id) => document.getElementById(id);

// Crea nodos con textContent (nunca innerHTML) para que el texto de la API no pueda inyectar HTML
function el(tag, { text, data = {}, ...props } = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  if (text !== undefined) node.textContent = text;
  Object.assign(node.dataset, data);
  node.append(...children);
  return node;
}

export function showMessage(text, type = 'error') {
  const box = $('message');
  box.className = `message message--${type}`;
  box.textContent = text;
  box.hidden = false;
}

export function clearMessage() {
  $('message').hidden = true;
}

export function setLoading(isLoading) {
  const button = $('search-btn');
  button.disabled = isLoading;
  button.textContent = isLoading ? 'Buscando...' : 'Buscar';
  if (isLoading) showMessage(MESSAGES.loading, 'info');
  // Al terminar solo se quita el aviso de carga; un error recién mostrado debe seguir visible
  else if ($('message').classList.contains('message--info')) clearMessage();
}

export function renderChoices(cities) {
  const box = $('choices');
  box.replaceChildren(
    el('h2', { text: 'Selecciona la ciudad' }),
    ...cities.map((city, index) => el('button', { type: 'button', className: 'choice', data: { index } },
      el('strong', { text: city.name }),
      el('small', { text: formatRegion(city) }),
    )),
  );
  box.hidden = false;
}

export function clearChoices() {
  const box = $('choices');
  box.replaceChildren();
  box.hidden = true;
}

export function renderWeather(city, weather, unit) {
  const card = $('weather');
  card.dataset.theme = weather.isDay ? 'day' : 'night';
  const row = (label, value) => el('p', { className: 'row' }, el('strong', { text: label }), el('span', { text: value }));

  card.replaceChildren(
    el('h2', { text: city.name }),
    el('p', { className: 'muted', text: formatRegion(city) }),
    el('p', { className: 'temp', text: `${Math.round(weather.temperature)} ${UNITS[unit]}` }),
    el('p', { text: weather.description }),
    row('Viento', `${formatNumber(weather.windSpeed)} ${weather.windUnit}`),
    row('Hora de la medición', formatTime(weather.time)),
    row('Amanecer', formatTime(weather.sunrise)),
    row('Atardecer', formatTime(weather.sunset)),
    el('p', { className: 'badge', text: weather.isDay ? '☀️ Es de día en la ciudad' : '🌙 Es de noche en la ciudad' }),
  );
  card.hidden = false;
}

export function renderHistory(list) {
  $('history').replaceChildren(
    ...(list.length
      ? list.map((city) => el('li', {},
          el('button', { type: 'button', className: 'history__city', text: [city.name, city.country].filter(Boolean).join(', '), data: { action: 'select', id: city.id } }),
          el('button', { type: 'button', className: 'history__remove', text: 'Eliminar', data: { action: 'remove', id: city.id } }),
        ))
      : [el('li', { className: 'muted', text: 'Aún no hay búsquedas.' })]),
  );
}

export function renderUnit(unit) {
  document.querySelectorAll('[data-unit]').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.unit === unit));
  });
}
