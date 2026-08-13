import { API_KEY } from './config.js';

const BASE_URL =
  'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline';

/**
 * Fetches raw weather data for a given location string
 * (city name, zip code, or "lat,lon").
 * Always requests US units (Fahrenheit) — the UI converts to
 * Celsius client-side so a unit toggle never needs a second request.
 * Returns the parsed JSON response from the API.
 */
export async function fetchWeatherData(location) {
  const url = `${BASE_URL}/${encodeURIComponent(
    location
  )}?unitGroup=us&include=days,current&key=${API_KEY}&contentType=json`;

  const response = await fetch(url);

  if (!response.ok) {
    if (response.status === 400 || response.status === 404) {
      throw new Error(`Could not find weather for "${location}".`);
    }
    throw new Error(`Weather service error (${response.status}).`);
  }

  const data = await response.json();
  console.log('Raw weather API response:', data);
  return data;
}
