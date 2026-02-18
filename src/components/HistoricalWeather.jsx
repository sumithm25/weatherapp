import React, { useState, useEffect } from 'react';
import { fetchHistoricalWeather } from '../services/weatherApi';
import './Weather.css';

function HistoricalWeather({ location }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [date, setDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().split('T')[0];
  });

  useEffect(() => {
    const getWeather = async () => {
      if (!location) return;
      
      setLoading(true);
      setError(null);
      
      try {
        const data = await fetchHistoricalWeather(location, date);
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getWeather();
  }, [location, date]);

  if (loading) return <div className="weather-card glass">Loading...</div>;
  if (error) return <div className="weather-card glass error">Error: {error}</div>;
  if (!weather) return <div className="weather-card glass">Enter a location to see historical weather</div>;

  const day = weather.forecast.forecastday[0];

  return (
    <div className="weather-card glass">
      <div className="date-picker">
        <label>Select Date:</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          max={new Date().toISOString().split('T')[0]}
          className="glass"
        />
      </div>

      <h2>{weather.location.name}, {weather.location.country}</h2>
      <p className="date-display">{day.date}</p>
      
      <div className="weather-main">
        <img src={day.day.condition.icon} alt={day.day.condition.text} />
        <div className="temperature">{day.day.avgtemp_c}°C</div>
      </div>
      <p className="condition">{day.day.condition.text}</p>
      
      <div className="weather-details">
        <div className="detail">
          <span>Max Temp</span>
          <strong>{day.day.maxtemp_c}°C</strong>
        </div>
        <div className="detail">
          <span>Min Temp</span>
          <strong>{day.day.mintemp_c}°C</strong>
        </div>
        <div className="detail">
          <span>Avg Humidity</span>
          <strong>{day.day.avghumidity}%</strong>
        </div>
        <div className="detail">
          <span>Total Precipitation</span>
          <strong>{day.day.totalprecip_mm} mm</strong>
        </div>
      </div>
    </div>
  );
}

export default HistoricalWeather;
