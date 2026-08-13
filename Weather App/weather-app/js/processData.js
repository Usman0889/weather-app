/**
 * Takes the raw Visual Crossing API response and returns a small,
 * flat object with only the fields the UI actually uses.
 * All temperatures are kept in Fahrenheit (the unit we requested);
 * the UI layer converts to Celsius for display when toggled.
 */
export function processWeatherData(rawData) {
  const current = rawData.currentConditions || {};
  const days = Array.isArray(rawData.days) ? rawData.days : [];

  return {
    resolvedAddress: rawData.resolvedAddress || rawData.address || 'Unknown location',
    timezone: rawData.timezone || '',
    current: {
      tempF: current.temp ?? null,
      feelsLikeF: current.feelslike ?? current.temp ?? null,
      humidity: current.humidity ?? null,
      windSpeedMph: current.windspeed ?? null,
      conditions: current.conditions || 'Unknown',
      icon: current.icon || 'default',
    },
    forecast: days.slice(0, 5).map((day, index) => ({
      date: day.datetime,
      label: index === 0 ? 'Today' : weekdayLabel(day.datetime),
      tempMaxF: day.tempmax ?? null,
      tempMinF: day.tempmin ?? null,
      conditions: day.conditions || 'Unknown',
      icon: day.icon || 'default',
    })),
  };
}

function weekdayLabel(dateString) {
  if (!dateString) return '';
  // Avoid timezone shifting the date backward by parsing as local, not UTC.
  const [year, month, day] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
}
