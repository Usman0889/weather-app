import { fetchWeatherData } from './api.js';
import { processWeatherData } from './processData.js';
import {
  showLoading,
  showError,
  clearStatus,
  renderWeather,
  setActiveUnitButtons,
} from './ui.js';

const form = document.getElementById('location-form');
const input = document.getElementById('location-input');
const unitFBtn = document.getElementById('unit-f');
const unitCBtn = document.getElementById('unit-c');

let currentWeatherData = null; // last successfully processed response
let currentUnit = 'f';

async function handleSearch(location) {
  showLoading();
  try {
    const rawData = await fetchWeatherData(location);
    const processed = processWeatherData(rawData);
    console.log('Processed weather data:', processed);
    currentWeatherData = processed;
    await renderWeather(currentWeatherData, currentUnit);
  } catch (err) {
    console.error(err);
    showError(err.message || 'Something went wrong fetching the weather.');
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const location = input.value.trim();
  if (!location) return;
  handleSearch(location);
});

unitFBtn.addEventListener('click', async () => {
  if (currentUnit === 'f') return;
  currentUnit = 'f';
  setActiveUnitButtons(currentUnit);
  if (currentWeatherData) await renderWeather(currentWeatherData, currentUnit);
});

unitCBtn.addEventListener('click', async () => {
  if (currentUnit === 'c') return;
  currentUnit = 'c';
  setActiveUnitButtons(currentUnit);
  if (currentWeatherData) await renderWeather(currentWeatherData, currentUnit);
});

// Show a default location on first load so the board isn't empty.
handleSearch('New York, NY');
