import React, { useState, useEffect } from 'react';
import { fetchMarineWeather } from '../services/weatherApi';
import './Weather.css';

function MarineWeather({ location }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getWeather = async () => {
      if (!location) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchMarineWeather(location);
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getWeather();
  }, [location]);

  if (loading) return <div className="weather-card glass">Loading...</div>;
  if (error) return <div className="weather-card glass error">Error: {error}</div>;
  if (!weather) return <div className="weather-card glass">Enter a coastal location to see marine weather</div>;

  const marine = weather.forecast.forecastday[0].day;
  const hour = weather.forecast.forecastday[0].hour[12];

  return (
    <div className="weather-card glass">
      <h2>{weather.location.name}, {weather.location.country}</h2>
      <p className="marine-note">🌊 Marine Weather Forecast</p>
      
      <div className="weather-main">
        <div className="temperature">{marine.avgtemp_c}°C</div>
      </div>
      <p className="condition">{marine.condition.text}</p>
      
      <div className="weather-details">
        <div className="detail">
          <span>Max Wind</span>
          <strong>{marine.maxwind_kph} km/h</strong>
        </div>
        <div className="detail">
          <span>Visibility</span>
          <strong>{marine.avgvis_km} km</strong>
        </div>
        <div className="detail">
          <span>Humidity</span>
          <strong>{marine.avghumidity}%</strong>
        </div>
        <div className="detail">
          <span>UV Index</span>
          <strong>{marine.uv}</strong>
        </div>
        <div className="detail">
          <span>Chance of Rain</span>
          <strong>{marine.daily_chance_of_rain}%</strong>
        </div>
        <div className="detail">
          <span>Precipitation</span>
          <strong>{marine.totalprecip_mm} mm</strong>
        </div>
      </div>

      {hour.wind_dir && (
        <div className="wind-info">
          <p>Wind Direction: {hour.wind_dir}</p>
          <p>Gust: {hour.gust_kph} km/h</p>
        </div>
      )}
    </div>
  );
}

export default MarineWeather;
