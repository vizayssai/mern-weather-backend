const mongoose = require("mongoose");

const weatherSearchSchema = new mongoose.Schema({
  city: {
    type: String,
    required: true,
  },
  temperature: {
    type: Number,
  },
  description: {
    type: String,
  },
  searchedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("WeatherSearch", weatherSearchSchema);
