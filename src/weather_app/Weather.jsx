import React from "react";
import './Weather.css'
import axios from "axios";
import { WiThermometer, WiHumidity, WiBarometer, WiStrongWind, WiSunrise, WiSunset, WiRaindrop } from "weather-icons-react";

function Weather() {
  const [cityName, setCityName] = React.useState("");
  const [weatherData, setWeatherData] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const fetchWeather = async () => {
    if (!cityName.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=3e5bc5cbec0aa9a2517e47158d462b06&units=metric`
      );
      setWeatherData(response.data);
    } catch (error) {
      console.error("Error fetching weather data:", error);
      setError("City not found. Please try again.");
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      fetchWeather();
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getWeatherIcon = (iconCode) => {
    return `http://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  return (
    <div className="weather-app">
      <div className="weather-container">
        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="Enter city name..."
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <button className="search-button" onClick={fetchWeather} disabled={loading}>
            {loading ? 'Loading...' : 'Get Weather'}
          </button>
        </div>

        {error && <div className="error">{error}</div>}

        {loading && (
          <div className="loading">
            <p>Fetching weather data...</p>
          </div>
        )}

        {weatherData && (
          <>
            <div className="current-weather">
              <div className="location">
                📍 {weatherData.name}, {weatherData.sys.country}
              </div>
              <div className="date-time">
                {formatDate(weatherData.dt)}
              </div>
              
              <div className="weather-description">
                <img 
                  src={getWeatherIcon(weatherData.weather[0].icon)} 
                  alt={weatherData.weather[0].description}
                  className="weather-icon"
                />
                <span>{weatherData.weather[0].description}</span>
              </div>

              <div className="temperature">
                {Math.round(weatherData.main.temp)}
              </div>

              <div className="feels-like">
                Feels like: {Math.round(weatherData.main.feels_like)}°C
              </div>
            </div>

            <div className="weather-details">
              <div className="detail-card">
                <div className="detail-icon">
                  <WiThermometer size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {weatherData.main.temp_min}° / {weatherData.main.temp_max}°
                </div>
                <div className="detail-label">Min / Max Temp</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <WiHumidity size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {weatherData.main.humidity}%
                </div>
                <div className="detail-label">Humidity</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <WiBarometer size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {weatherData.main.pressure} hPa
                </div>
                <div className="detail-label">Pressure</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <WiStrongWind size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {weatherData.wind.speed} m/s
                </div>
                <div className="detail-label">Wind Speed</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <WiSunrise size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {formatTime(weatherData.sys.sunrise)}
                </div>
                <div className="detail-label">Sunrise</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <WiSunset size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {formatTime(weatherData.sys.sunset)}
                </div>
                <div className="detail-label">Sunset</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">
                  <WiRaindrop size={48} color="#fff" />
                </div>
                <div className="detail-value">
                  {weatherData.visibility / 1000} km
                </div>
                <div className="detail-label">Visibility</div>
              </div>

              <div className="detail-card">
                <div className="detail-icon">☁️</div>
                <div className="detail-value">
                  {weatherData.clouds.all}%
                </div>
                <div className="detail-label">Cloudiness</div>
              </div>
            </div>
          </>
        )}

        {!weatherData && !loading && !error && (
          <div className="current-weather">
            <h2>Weather Dashboard</h2>
            <p>Enter a city name to get current weather information</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;