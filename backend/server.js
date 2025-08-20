const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(bodyParser.json());

// Mock weather data
const weatherData = {
  Chennai: {
    location: 'Chennai',
    temperature: 34,
    humidity: 78,
    condition: 'Cloudy',
    wind_speed: 15
  },
  Mumbai: {
    location: 'Mumbai',
    temperature: 29,
    humidity: 88,
    condition: 'Rainy',
    wind_speed: 12
  }
};

// Mock news data
const newsData = {
  Chennai: [
    'Heavy rainfall expected later this week.',
    'New metro line inauguration boosts city transport.'
  ],
  Mumbai: [
    'Local trains experience delays due to monsoon.',
    'BMC plans new waste management initiative.'
  ]
};

app.post('/weather-summary', async (req, res) => {
  const { location } = req.body;
  const weather = weatherData[location];

  if (!weather) {
    return res.status(404).json({ error: 'Location not found' });
  }

  const prompt = `Create a short, friendly weather summary for this data:\n${JSON.stringify(weather)}`;

  try {
    const response = await axios.post('http://127.0.0.1:11434/api/generate', {
      model: 'tinyllama',
      prompt,
      stream: false
    });
    res.json({ summary: response.data.response });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'LLM call failed', details: err.message });
  }
});

app.post('/news-summary', async (req, res) => {
  const { location } = req.body;
  const news = newsData[location];

  if (!news) {
    return res.status(404).json({ error: 'Location not found' });
  }

  const prompt = `Summarize the following local news headlines in a casual tone:\n${news.join('\n')}`;

  try {
    const response = await axios.post('http://127.0.0.1:11434/api/generate', {
      model: 'tinyllama',
      prompt,
      stream: false
    });
    res.json({ summary: response.data.response });
  } catch (err) {
    res.status(500).json({ error: 'LLM call failed', details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
