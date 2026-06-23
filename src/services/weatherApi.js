import axios from 'axios';

// Open-Meteo — completely free, no API key, works instantly
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';
// Nominatim (OpenStreetMap) — free reverse + forward geocoding
const NOMINATIM_REVERSE = 'https://nominatim.openstreetmap.org/reverse';
const NOMINATIM_SEARCH  = 'https://nominatim.openstreetmap.org/search';

// WMO weather interpretation codes → description & emoji
const WMO = {
  0:  { desc: 'Clear Sky',              icon: '☀️' },
  1:  { desc: 'Mainly Clear',           icon: '🌤️' },
  2:  { desc: 'Partly Cloudy',          icon: '⛅' },
  3:  { desc: 'Overcast',               icon: '☁️' },
  45: { desc: 'Foggy',                  icon: '🌫️' },
  48: { desc: 'Rime Fog',               icon: '🌫️' },
  51: { desc: 'Light Drizzle',          icon: '🌦️' },
  53: { desc: 'Drizzle',                icon: '🌦️' },
  55: { desc: 'Heavy Drizzle',          icon: '🌧️' },
  61: { desc: 'Slight Rain',            icon: '🌧️' },
  63: { desc: 'Moderate Rain',          icon: '🌧️' },
  65: { desc: 'Heavy Rain',             icon: '🌧️' },
  71: { desc: 'Slight Snow',            icon: '❄️' },
  73: { desc: 'Snowfall',               icon: '❄️' },
  75: { desc: 'Heavy Snow',             icon: '❄️' },
  77: { desc: 'Snow Grains',            icon: '❄️' },
  80: { desc: 'Slight Showers',         icon: '🌦️' },
  81: { desc: 'Moderate Showers',       icon: '🌧️' },
  82: { desc: 'Violent Showers',        icon: '⛈️' },
  95: { desc: 'Thunderstorm',           icon: '⛈️' },
  96: { desc: 'Thunderstorm w/ Hail',   icon: '⛈️' },
  99: { desc: 'Heavy Hail Thunderstorm',icon: '⛈️' },
};

// Build a normalised weather object from Open-Meteo response
const buildWeatherData = (data, cityName) => {
  const cw   = data.current_weather || {};
  const hourly = data.hourly || {};

  // Find the hourly index closest to the current hour
  const nowPrefix = new Date().toISOString().substring(0, 13); // "YYYY-MM-DDTHH"
  const times = hourly.time || [];
  let hi = times.findIndex((t) => t.startsWith(nowPrefix));
  if (hi < 0) hi = 0;

  const wmo = WMO[cw.weathercode] || { desc: 'Unknown', icon: '🌡️' };

  // 24-hour window temps for min/max
  const temps24 = (hourly.temperature_2m || []).slice(hi, hi + 24).filter(Number.isFinite);

  return {
    name: cityName,
    weatherIcon: wmo.icon,
    weather: [{ main: wmo.desc, description: wmo.desc }],
    main: {
      temp:       Math.round(cw.temperature ?? 0),
      feels_like: Math.round(hourly.apparent_temperature?.[hi] ?? cw.temperature ?? 0),
      humidity:   hourly.relativehumidity_2m?.[hi] ?? null,
      pressure:   Math.round(hourly.surface_pressure?.[hi] ?? 0),
      temp_min:   temps24.length ? Math.round(Math.min(...temps24)) : Math.round(cw.temperature ?? 0),
      temp_max:   temps24.length ? Math.round(Math.max(...temps24)) : Math.round(cw.temperature ?? 0),
    },
    wind: {
      // OWM returns m/s; Open-Meteo uses km/h → convert
      speed: cw.windspeed != null ? (cw.windspeed / 3.6).toFixed(1) : null,
    },
  };
};

// Reverse geocode lat/lon → city name (Nominatim)
const reverseGeocode = async (lat, lon) => {
  try {
    const res = await axios.get(NOMINATIM_REVERSE, {
      params: { lat, lon, format: 'json' },
      headers: { 'Accept-Language': 'en' },
      timeout: 5000,
    });
    const addr = res.data?.address || {};
    return addr.city || addr.town || addr.village || addr.county || res.data?.display_name?.split(',')[0] || 'Your Location';
  } catch {
    return 'Your Location';
  }
};

// Forward geocode city name → lat/lon (Nominatim)
const forwardGeocode = async (city) => {
  const res = await axios.get(NOMINATIM_SEARCH, {
    params: { q: city, format: 'json', limit: 1 },
    headers: { 'Accept-Language': 'en' },
    timeout: 6000,
  });
  if (!res.data?.[0]) throw new Error(`City "${city}" not found. Try a different spelling.`);
  const r = res.data[0];
  return { lat: parseFloat(r.lat), lon: parseFloat(r.lon), name: r.display_name.split(',')[0] };
};

// Fetch weather grid from Open-Meteo
const fetchOpenMeteo = async (lat, lon) => {
  const res = await axios.get(WEATHER_URL, {
    params: {
      latitude:      lat,
      longitude:     lon,
      current_weather: true,
      hourly:        'temperature_2m,apparent_temperature,relativehumidity_2m,surface_pressure',
      wind_speed_unit: 'kmh',
      timezone:      'auto',
    },
    timeout: 8000,
  });
  return res.data;
};

export const fetchWeatherByCoords = async (lat, lon) => {
  const [data, cityName] = await Promise.all([
    fetchOpenMeteo(lat, lon),
    reverseGeocode(lat, lon),
  ]);
  return buildWeatherData(data, cityName);
};

export const fetchWeatherByCity = async (city = 'Chennai') => {
  const { lat, lon, name } = await forwardGeocode(city);
  const data = await fetchOpenMeteo(lat, lon);
  return buildWeatherData(data, name);
};
