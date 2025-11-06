import React, { useState } from 'react';
import './WeatherForm.css';

const WeatherForm = ({ onAddWeather }) => {
  const [formData, setFormData] = useState({
    city: '',
    country: '',
    temperature: '',
    unit: '°C',
    condition: 'Sunny',
    humidity: '',
    wind: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddWeather({
      ...formData,
      feelsLike: `${parseInt(formData.temperature) - 2}°C`, // Simple calculation for feels like
      timestamp: 'Updated just now'
    });
    // Reset form
    setFormData({
      city: '',
      country: '',
      temperature: '',
      unit: '°C',
      condition: 'Sunny',
      humidity: '',
      wind: ''
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div className="weather-form-container">
      <h2>Weather Cards</h2>
      <form onSubmit={handleSubmit} className="weather-form">
        <div className="form-row">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <input
            type="number"
            name="temperature"
            placeholder="Temperature"
            value={formData.temperature}
            onChange={handleChange}
            required
          />
          <select name="unit" value={formData.unit} onChange={handleChange}>
            <option value="°C">°C</option>
            <option value="°F">°F</option>
          </select>
        </div>

        <div className="form-row">
          <select name="condition" value={formData.condition} onChange={handleChange}>
            <option value="Sunny">Sunny</option>
            <option value="Cloudy">Cloudy</option>
            <option value="Rainy">Rainy</option>
            <option value="Haze">Haze</option>
            <option value="Snow">Snow</option>
          </select>
          <input
            type="number"
            name="humidity"
            placeholder="Humidity %"
            value={formData.humidity}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <input
            type="number"
            name="wind"
            placeholder="Wind Speed"
            value={formData.wind}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="add-button">Add</button>
      </form>
    </div>
  );
};

export default WeatherForm;