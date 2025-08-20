import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [location, setLocation] = useState('Chennai');
  const [weatherSummary, setWeatherSummary] = useState('');
  const [newsSummary, setNewsSummary] = useState('');
  const [loadingWeather, setLoadingWeather] = useState(false);
  const [loadingNews, setLoadingNews] = useState(false);

  const fetchWeatherSummary = async () => {
    setLoadingWeather(true);
    try {
      const res = await axios.post('http://localhost:5000/weather-summary', { location });
      setWeatherSummary(res.data.summary);
    } catch (err) {
      setWeatherSummary('Error fetching weather summary');
    } finally {
      setLoadingWeather(false);
    }
  };

  const fetchNewsSummary = async () => {
    setLoadingNews(true);
    try {
      const res = await axios.post('http://localhost:5000/news-summary', { location });
      setNewsSummary(res.data.summary);
    } catch (err) {
      setNewsSummary('Error fetching news summary');
    } finally {
      setLoadingNews(false);
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>🧠 AI Local Assistant</h2>
      <select onChange={(e) => setLocation(e.target.value)} value={location}>
        <option value="Chennai">Chennai</option>
        <option value="Mumbai">Mumbai</option>
      </select>
      <div style={{ marginTop: '1rem' }}>
        <button onClick={fetchWeatherSummary} disabled={loadingWeather}>
          {loadingWeather ? 'Thinking...' : 'Get Weather Summary'}
        </button>
        <button onClick={fetchNewsSummary} disabled={loadingNews} style={{ marginLeft: '1rem' }}>
          {loadingNews ? 'Thinking...' : 'Get News Summary'}
        </button>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h4>🌦️ Weather Summary:</h4>
        <p>{weatherSummary}</p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <h4>📰 News Summary:</h4>
        <p>{newsSummary}</p>
      </div>
    </div>
  );
}

export default App;
