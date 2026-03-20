import React from 'react';

function WeatherCard({ data }) {
  const { name, main, weather, wind } = data;

  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`}
        alt={weather[0].description}
      />
      <p className="condition">{weather[0].description}</p>
      <div className="weather-details">
        <p>🌡️ Temperature: <strong>{main.temp}°C</strong></p>
        <p>🤔 Feels Like: <strong>{main.feels_like}°C</strong></p>
        <p>💧 Humidity: <strong>{main.humidity}%</strong></p>
        <p>💨 Wind Speed: <strong>{wind.speed} m/s</strong></p>
      </div>
    </div>
  );
}

export default WeatherCard;