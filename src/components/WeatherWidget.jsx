import React, { useEffect, useState, useCallback } from 'react';
import { fetchWeatherByCoords, fetchWeatherByCity } from '../services/weatherApi';

const WEATHER_ICONS = {
  Clear: '☀️',
  Clouds: '☁️',
  Rain: '🌧️',
  Drizzle: '🌦️',
  Thunderstorm: '⛈️',
  Snow: '❄️',
  Mist: '🌫️',
  Fog: '🌫️',
  Haze: '🌫️',
  Smoke: '💨',
  Tornado: '🌪️',
};

const SkeletonBar = ({ width = '100%', height = '16px', style = {} }) => (
  <div className="skeleton" style={{ width, height, borderRadius: '6px', ...style }} />
);

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [cityLabel, setCityLabel] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const loadWeather = useCallback(async (forceCity = null) => {
    setLoading(true);
    setError(null);
    try {
      if (forceCity) {
        const data = await fetchWeatherByCity(forceCity);
        setWeather(data);
        setCityLabel(data.name);
        return;
      }
      if (!navigator.geolocation) {
        const data = await fetchWeatherByCity('Chennai');
        setWeather(data);
        setCityLabel(data.name);
        return;
      }
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          try {
            const data = await fetchWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
            setWeather(data);
            setCityLabel(data.name);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        },
        async () => {
          try {
            const data = await fetchWeatherByCity('Chennai');
            setWeather(data);
            setCityLabel(data.name);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        }
      );
      return;
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadWeather();
  }, [loadWeather]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      loadWeather(searchInput.trim());
      setSearchInput('');
    }
  };

  const weatherIcon = weather
    ? WEATHER_ICONS[weather.weather?.[0]?.main] || '🌡️'
    : null;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <span style={{ fontSize: '1.2rem' }}>🌤️</span>
        <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: '#6366F1', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Weather
        </h3>
        {cityLabel && (
          <span style={{ marginLeft: 'auto', fontSize: '0.78rem', color: '#64748B' }}>
            📍 {cityLabel}
          </span>
        )}
      </div>

      {/* Loading skeleton */}
      {loading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
          <SkeletonBar height="40px" width="70%" />
          <SkeletonBar height="14px" width="90%" />
          <SkeletonBar height="14px" width="80%" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginTop: '12px' }}>
            <SkeletonBar height="45px" />
            <SkeletonBar height="45px" />
            <SkeletonBar height="45px" />
          </div>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
          <p style={{ fontSize: '1.5rem', marginBottom: '4px' }}>😕</p>
          <p style={{ color: '#94A3B8', fontSize: '0.8rem', marginBottom: '12px' }}>{error}</p>
          <button
            className="btn-secondary"
            style={{ padding: '6px 16px', fontSize: '0.75rem', margin: '0 auto' }}
            onClick={() => loadWeather('Chennai')}
          >
            Retry
          </button>
        </div>
      )}

      {/* Weather data */}
      {weather && !loading && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          {/* Main temp */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', marginBottom: '10px' }}>
            <span style={{ fontSize: '2.5rem' }}>{weatherIcon}</span>
            <div>
              <div style={{ fontSize: '2.4rem', fontWeight: 700, color: '#E2E8F0', lineHeight: 1, fontFamily: 'Space Grotesk, sans-serif' }}>
                {Math.round(weather.main?.temp)}°C
              </div>
              <div style={{ color: '#94A3B8', fontSize: '0.8rem', marginTop: '2px' }}>
                {weather.weather?.[0]?.description
                  ?.split(' ')
                  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
                  .join(' ')}
              </div>
            </div>
          </div>

          {/* Details grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', marginTop: '4px' }}>
            {[
              { label: 'Feels Like', value: `${Math.round(weather.main?.feels_like)}°C`, icon: '🤔' },
              { label: 'Humidity',   value: `${weather.main?.humidity}%`, icon: '💧' },
              { label: 'Wind',       value: `${weather.wind?.speed} m/s`, icon: '💨' },
              { label: 'Pressure',   value: `${weather.main?.pressure} hPa`, icon: '📊' },
              { label: 'Min Temp',   value: `${Math.round(weather.main?.temp_min)}°C`, icon: '🥶' },
              { label: 'Max Temp',   value: `${Math.round(weather.main?.temp_max)}°C`, icon: '🌡️' },
            ].map(({ label, value, icon }) => (
              <div
                key={label}
                style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '8px', padding: '6px 4px', textAlign: 'center' }}
              >
                <div style={{ fontSize: '0.95rem' }}>{icon}</div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#E2E8F0', marginTop: '2px' }}>{value}</div>
                <div style={{ fontSize: '0.6rem', color: '#64748B' }}>{label}</div>
              </div>
            ))}
          </div>

          {/* City search */}
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
            <input
              type="text"
              placeholder="Search city…"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              style={{
                flex: 1,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '8px',
                padding: '7px 12px',
                fontSize: '0.78rem',
                color: '#E2E8F0',
                outline: 'none',
              }}
            />
            <button type="submit" className="btn-secondary" style={{ padding: '7px 12px', fontSize: '0.75rem' }}>
              Go
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default WeatherWidget;
