import clear_icon  from './assets/clear.png';
import cloud_icon from './assets/cloud.png';
import snow_icon from './assets/snow.png';
import drizzle_icon from './assets/drizzle.png';
import rain_icon from './assets/rain.png';
import humidity_icon from './assets/humidity.png';
import wind_icon from './assets/wind.png';
import search_icon from './assets/search.png';
import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';

const API_KEY = "35acbdd3cc26886daba8f09c654511b3";

const allIcons = {
  "01d": clear_icon,
  "01n": clear_icon,
  "02d": cloud_icon,
  "02n": cloud_icon,
  "03d": cloud_icon,
  "03n": cloud_icon,
  "04d": drizzle_icon,
  "04n": drizzle_icon,
  "09d": rain_icon,
  "09n": rain_icon,
  "10d": rain_icon,
  "10n": rain_icon,
  "13d": snow_icon,
  "13n": snow_icon
};

const App = () => {
  const [weatherData, setWeatherData] = useState({});
  const [input, setInput] = useState("");

  // ✅ function to fetch weather
  const fetchWeather = useCallback((cityName) => {
    if (!cityName) return; // prevent empty input

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`;

    axios.get(url)
      .then((response) => {
        const icon = allIcons[response.data.weather[0].icon] || clear_icon;

        setWeatherData({
          humidity: response.data.main.humidity,
          windSpeed: response.data.wind.speed,
          temperature: Math.floor(response.data.main.temp),
          location: response.data.name,
          icon: icon,
          description: response.data.weather[0].description,
        });
      })
      .catch((err) => {
        console.error(err);
        alert("City not found ❌");
      });
  }, []);

  // ✅ load default city once
  useEffect(() => {
    fetchWeather("New York");
  }, [fetchWeather]);

  return (
    <main className="weather-page">
      <section className="weather-card" aria-label="Weather information">
        <div className="brand">
          <span className="brand-mark" aria-hidden="true">W</span>
          <span>Weatherly</span>
        </div>

        <form
          className="search-bar"
          onSubmit={(event) => {
            event.preventDefault();
            fetchWeather(input);
          }}
        >
          <img src={search_icon} alt="" aria-hidden="true" />
          <input
            type="text"
            placeholder="Enter city..."
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="City name"
          />
          <button type="submit">Search</button>
        </form>

        {weatherData.location && (
          <div className="weather-content">
            <div className="weather-main">
              <img className="weather-icon" src={weatherData.icon} alt={weatherData.description} />
              <div>
                <p className="location">{weatherData.location}</p>
                <p className="temperature">{weatherData.temperature}<span>°C</span></p>
                <p className="description">{weatherData.description}</p>
              </div>
            </div>

            <div className="weather-details">
              <div className="detail">
                <img src={humidity_icon} alt="" />
                <div>
                  <p className="detail-label">Humidity</p>
                  <p className="detail-value">{weatherData.humidity}%</p>
                </div>
              </div>
              <div className="detail">
                <img src={wind_icon} alt="" />
                <div>
                  <p className="detail-label">Wind</p>
                  <p className="detail-value">{weatherData.windSpeed} km/h</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
};

export default App;
