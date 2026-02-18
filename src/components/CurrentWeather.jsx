import React, { useState, useEffect } from 'react';
import { fetchCurrentWeather } from '../services/weatherApi';
import './Weather.css';

function CurrentWeather({ location }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getWeather = async () => {
      if (!location) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchCurrentWeather(location);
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
  if (!weather) return <div className="weather-card glass">Enter a location to see weather</div>;

  return (
    <div className="weather-card glass">
      <h2>{weather.location.name}, {weather.location.country}</h2>
      <div className="weather-main">
        <img src={weather.current.condition.icon} alt={weather.current.condition.text} />
        <div className="temperature">{weather.current.temp_c}°C</div>
      </div>
      <p className="condition">{weather.current.condition.text}</p>
      
      <div className="weather-details">
        <div className="detail">
          <span>Feels Like</span>
          <strong>{weather.current.feelslike_c}°C</strong>
        </div>
        <div className="detail">
          <span>Humidity</span>
          <strong>{weather.current.humidity}%</strong>
        </div>
        <div className="detail">
          <span>Wind</span>
          <strong>{weather.current.wind_kph} km/h</strong>
        </div>
        <div className="detail">
          <span>Pressure</span>
          <strong>{weather.current.pressure_mb} mb</strong>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;
