import React, { useState } from 'react';
import CurrentWeather from './components/CurrentWeather';
import HistoricalWeather from './components/HistoricalWeather';
import MarineWeather from './components/MarineWeather';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('current');
  const [location, setLocation] = useState('London');

  return (
    <div className="app">
      <header className="header glass">
        <h1>🌤️ Weather App</h1>
        <div className="location-input">
          <input
            type="text"
            placeholder="Enter location..."
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="glass"
          />
        </div>
      </header>

      <nav className="tabs glass">
        <button
          className={activeTab === 'current' ? 'active' : ''}
          onClick={() => setActiveTab('current')}
        >
          Current Weather
        </button>
        <button
          className={activeTab === 'historical' ? 'active' : ''}
          onClick={() => setActiveTab('historical')}
        >
          Historical Weather
        </button>
        <button
          className={activeTab === 'marine' ? 'active' : ''}
          onClick={() => setActiveTab('marine')}
        >
          Marine Weather
        </button>
      </nav>

      <main className="content">
        {activeTab === 'current' && <CurrentWeather location={location} />}
        {activeTab === 'historical' && <HistoricalWeather location={location} />}
        {activeTab === 'marine' && <MarineWeather location={location} />}
      </main>
    </div>
  );
}

export default App;
