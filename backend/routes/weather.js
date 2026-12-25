const express = require('express');
const axios = require('axios');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

// GET /api/weather?city=Chennai
router.get('/', auth, async (req, res) => {
  const { city } = req.query;
  if (!city) {
    return res.status(400).json({ message: 'City query parameter is required' });
  }

  try {
    const url = 'https://api.openweathermap.org/data/2.5/weather';
    const { data } = await axios.get(url, {
      params: {
        q: city,
        appid: process.env.OPENWEATHER_API_KEY,
        units: 'metric',
      },
    });

    res.json({
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      feelsLike: data.main.feels_like,
      humidity: data.main.humidity,
      windSpeed: data.wind.speed,
      condition: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    });
  } catch (err) {
    const status = err.response?.status || 500;
    const message = status === 404 ? 'City not found' : 'Failed to fetch weather data';
    res.status(status).json({ message });
  }
});

// GET /api/weather/favorites
router.get('/favorites', auth, async (req, res) => {
  const user = await User.findById(req.userId).select('favoriteCities');
  res.json({ favoriteCities: user.favoriteCities });
});

// POST /api/weather/favorites
router.post('/favorites', auth, async (req, res) => {
  const { city } = req.body;
  if (!city) return res.status(400).json({ message: 'City is required' });

  const user = await User.findById(req.userId);
  if (!user.favoriteCities.includes(city)) {
    user.favoriteCities.push(city);
    await user.save();
  }
  res.json({ favoriteCities: user.favoriteCities });
});

// DELETE /api/weather/favorites/:city
router.delete('/favorites/:city', auth, async (req, res) => {
  const cityToRemove = req.params.city;
  const user = await User.findById(req.userId);
  user.favoriteCities = user.favoriteCities.filter(
    (c) => c.toLowerCase() !== cityToRemove.toLowerCase()
  );
  await user.save();
  res.json({ favoriteCities: user.favoriteCities });
});

module.exports = router;