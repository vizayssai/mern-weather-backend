const express = require("express");
const axios = require("axios");
const WeatherSearch = require("../models/WeatherSearch");

const router = express.Router();

router.post("/weather", async (req, res) => {
  try {
    const { city } = req.body;

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=metric`;

    const response = await axios.get(url);

    const weatherData = {
      city: response.data.name,
      temperature: response.data.main.temp,
      description: response.data.weather[0].description,
    };

    const savedWeather = await WeatherSearch.create(weatherData);
    res.status(200).json(savedWeather);
  } catch (error) {
    res.status(500).json({ message: "City not found or API error" });
  }
});

module.exports = router;
