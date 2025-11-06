import React from 'react';
import './WeatherCard.css';

const WeatherCard = ({ weather, onDelete }) => {
  // Format forecast data
  const forecast = [
    { day: 'Mon', temp: '25°C' },
    { day: 'Tue', temp: '22°C' },
    { day: 'Wed', temp: '24°C' },
    { day: 'Thu', temp: '23°C' },
    { day: 'Fri', temp: '26°C' }
  ];

  const highlights = [
    { label: 'Sunrise', value: '6:00 AM' },
    { label: 'Sunset', value: '6:45 PM' },
    { label: 'Pressure', value: '1012 hPa' },
    { label: 'Visibility', value: '10 km' },
    { label: 'Air Quality', value: 'Good' }
  ];

  return (
    <div className="weather-card">
      <button className="delete-button" onClick={() => onDelete()}>×</button>
      
      <div className="card-header">
        <h3>{weather.city}, {weather.country}</h3>
        <div className="temperature">
          {weather.temperature}{weather.unit}
        </div>
        <div className="weather-info">
          <div>{weather.condition}</div>
          <div>Feels like: {weather.feelsLike}</div>
          <div>Humidity: {weather.humidity}% | Wind: {weather.wind}</div>
          <div className="timestamp">{weather.timestamp}</div>
        </div>
      </div>

      <div className="forecast">
        <h4>Forecast</h4>
        <div className="forecast-items">
          {forecast.map((item, index) => (
            <div key={index} className="forecast-item">
              <div>{item.day}</div>
              <div>{item.temp}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="highlights">
        <h4>Highlights</h4>
        {highlights.map((item, index) => (
          <div key={index} className="highlight-item">
            <span>{item.label}:</span> {item.value}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherCard;