import React, { useState, useEffect } from 'react';
import { FiBarChart, FiSettings, FiInfo } from 'lucide-react';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState({});
  const [ramUsage, setRamUsage] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    fetch('/api/weather-data')
      .then(response => response.json())
      .then(data => setWeatherData(data));

    fetch('/api/ram-usage')
      .then(response => response.json())
      .then(data => setRamUsage(data));
  }, []);

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    fetch('/api/submit-data', {
      method: 'POST',
      body: formData,
    })
      .then(response => response.json())
      .then(data => console.log(data));
  };

  return (
    <div className={`app ${isDarkMode ? 'dark-mode' : ''}`}>
      <header className="header">
        <h1>RAM Weather Optimizer Pro Max Plus Alt 10</h1>
        <button className="dark-mode-toggle" onClick={handleDarkModeToggle}>
          <FiSettings />
        </button>
      </header>
      <main className="main">
        <section className="weather-data">
          <h2>Weather Data</h2>
          <ul>
            {Object.keys(weatherData).map((key, index) => (
              <li key={index}>{`${key}: ${weatherData[key]}`}</li>
            ))}
          </ul>
        </section>
        <section className="ram-usage">
          <h2>RAM Usage</h2>
          <p>{`Current RAM usage: ${ramUsage} MB`}</p>
          <progress value={ramUsage} max={1024} />
        </section>
        <section className="submit-data">
          <h2>Submit Data</h2>
          <form onSubmit={handleSubmit}>
            <label>
              Data:
              <input type="text" name="data" />
            </label>
            <button type="submit">Submit</button>
          </form>
        </section>
      </main>
      <footer className="footer">
        <p>&copy; 2024 RAM Weather Optimizer Pro Max Plus Alt 10</p>
        <button className="info-button" onClick={() => alert('Info button clicked!')}>
          <FiInfo />
        </button>
        <button className="chart-button" onClick={() => alert('Chart button clicked!')}>
          <FiBarChart />
        </button>
      </footer>
    </div>
  );
}

export default App;