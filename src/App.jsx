import React, { useState } from 'react';
import WeatherForm from './components/WeatherForm';
import WeatherCard from './components/WeatherCard';
import './App.css';

function App() {
  const [weatherCards, setWeatherCards] = useState([]);

  const handleAddWeather = (weatherData) => {
    setWeatherCards([...weatherCards, weatherData]);
  };

  const handleDeleteCard = (index) => {
    const newCards = weatherCards.filter((_, i) => i !== index);
    setWeatherCards(newCards);
  };

  return (
    <div className="app">
      <WeatherForm onAddWeather={handleAddWeather} />
      <div className="cards-container">
        {weatherCards.map((weather, index) => (
          <WeatherCard 
            key={index} 
            weather={weather} 
            onDelete={() => handleDeleteCard(index)} 
          />
        ))}
      </div>
      {weatherCards.length > 0 && (
        <button 
          className="clear-all-button" 
          onClick={() => setWeatherCards([])}
        >
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;