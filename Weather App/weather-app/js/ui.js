const statusArea = document.getElementById('status-area');
const currentPanel = document.getElementById('current-panel');
const forecastPanel = document.getElementById('forecast-panel');
const resolvedLocationEl = document.getElementById('resolved-location');
const currentIconEl = document.getElementById('current-icon');
const tempFlapsEl = document.getElementById('temp-flaps');
const currentConditionsEl = document.getElementById('current-conditions');
const feelslikeStatEl = document.getElementById('feelslike-stat');
const humidityStatEl = document.getElementById('humidity-stat');
const windStatEl = document.getElementById('wind-stat');
const forecastRowsEl = document.getElementById('forecast-rows');
const unitFBtn = document.getElementById('unit-f');
const unitCBtn = document.getElementById('unit-c');

// Maps the icon strings the API returns to one of our hand-drawn icon
// modules. Anything not listed here falls back to icons/default.js.
const ICON_FILE_MAP = {
  'clear-day': 'clear-day',
  'clear-night': 'clear-night',
  cloudy: 'cloudy',
  'partly-cloudy-day': 'partly-cloudy-day',
  'partly-cloudy-night': 'partly-cloudy-night',
  rain: 'rain',
  'showers-day': 'rain',
  'showers-night': 'rain',
  snow: 'snow',
  'snow-showers-day': 'snow',
  'snow-showers-night': 'snow',
  'thunder-rain': 'thunder',
  'thunder-showers-day': 'thunder',
  'thunder-showers-night': 'thunder',
  thunder: 'thunder',
  fog: 'fog',
  wind: 'wind',
};

/** Dynamically imports the SVG markup for a given API icon key. */
async function loadIconMarkup(iconKey) {
  const file = ICON_FILE_MAP[iconKey] || 'default';
  try {
    const mod = await import(`./icons/${file}.js`);
    return mod.default;
  } catch (err) {
    const fallback = await import('./icons/default.js');
    return fallback.default;
  }
}

export function showLoading() {
  currentPanel.hidden = true;
  forecastPanel.hidden = true;
  statusArea.innerHTML = '';

  const loading = document.createElement('div');
  loading.className = 'flap-loading';
  loading.setAttribute('role', 'status');
  'FETCHING'.split('').forEach((char) => {
    const flap = document.createElement('span');
    flap.className = 'flap flap-loading-char';
    flap.textContent = char;
    loading.appendChild(flap);
  });
  statusArea.appendChild(loading);
}

export function showError(message) {
  currentPanel.hidden = true;
  forecastPanel.hidden = true;
  statusArea.innerHTML = '';

  const error = document.createElement('p');
  error.className = 'status-error';
  error.textContent = message;
  statusArea.appendChild(error);
}

export function clearStatus() {
  statusArea.innerHTML = '';
}

function fahrenheitToDisplay(tempF, unit) {
  if (tempF === null || tempF === undefined) return '\u2014';
  const value = unit === 'c' ? ((tempF - 32) * 5) / 9 : tempF;
  return `${Math.round(value)}\u00b0`;
}

function renderTempFlaps(tempString) {
  tempFlapsEl.innerHTML = '';
  [...tempString].forEach((char) => {
    const flap = document.createElement('span');
    flap.className = 'flap';
    flap.textContent = char;
    tempFlapsEl.appendChild(flap);
  });
}

function windToDisplay(mph, unit) {
  if (mph === null || mph === undefined) return '\u2014';
  if (unit === 'c') {
    const kph = mph * 1.60934;
    return `${Math.round(kph)} km/h`;
  }
  return `${Math.round(mph)} mph`;
}

/** Renders the current-conditions panel and 5-day forecast panel. */
export async function renderWeather(weatherData, unit) {
  clearStatus();
  currentPanel.hidden = false;
  forecastPanel.hidden = false;

  resolvedLocationEl.textContent = weatherData.resolvedAddress;

  renderTempFlaps(fahrenheitToDisplay(weatherData.current.tempF, unit));
  currentConditionsEl.textContent = weatherData.current.conditions;
  feelslikeStatEl.textContent = fahrenheitToDisplay(
    weatherData.current.feelsLikeF,
    unit
  );
  humidityStatEl.textContent =
    weatherData.current.humidity !== null
      ? `${Math.round(weatherData.current.humidity)}%`
      : '\u2014';
  windStatEl.textContent = windToDisplay(weatherData.current.windSpeedMph, unit);

  currentIconEl.innerHTML = await loadIconMarkup(weatherData.current.icon);

  forecastRowsEl.innerHTML = '';
  for (const day of weatherData.forecast) {
    const row = document.createElement('div');
    row.className = 'forecast-row';

    const label = document.createElement('span');
    label.className = 'forecast-day';
    label.textContent = day.label;

    const icon = document.createElement('span');
    icon.className = 'forecast-icon';
    icon.innerHTML = await loadIconMarkup(day.icon);

    const temps = document.createElement('span');
    temps.className = 'forecast-temps';
    temps.innerHTML = `<span class="forecast-max">${fahrenheitToDisplay(
      day.tempMaxF,
      unit
    )}</span><span class="forecast-min">${fahrenheitToDisplay(
      day.tempMinF,
      unit
    )}</span>`;

    row.append(label, icon, temps);
    forecastRowsEl.appendChild(row);
  }
}

export function setActiveUnitButtons(unit) {
  const isF = unit === 'f';
  unitFBtn.classList.toggle('active', isF);
  unitFBtn.setAttribute('aria-pressed', String(isF));
  unitCBtn.classList.toggle('active', !isF);
  unitCBtn.setAttribute('aria-pressed', String(!isF));
}
