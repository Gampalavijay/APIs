import { useState } from "react";
import "./App.css";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "be10e6e427374eb3ffdb3e35826b4111"; // Replace with your OpenWeatherMap API key

  const getWeather = async (e) => {
    e.preventDefault();

    const city = e.target.userInput.value.trim();

    if (!city) {
      setError("Please enter a city name.");
      setWeather(null);
      return;
    }

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setError(data.message);
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      console.log(err);
      setError("Something went wrong!");
      setWeather(null);
    }

    e.target.reset();
  };

  // Background based on weather
  const weatherType = weather?.weather[0]?.main.toLowerCase();

  let backgroundClass = "";

  if (weather) {
    if (weatherType.includes("clear")) {
      backgroundClass = "sunny";
    } else if (weatherType.includes("cloud")) {
      backgroundClass = "cloudy";
    } else if (
      weatherType.includes("rain") ||
      weatherType.includes("drizzle")
    ) {
      backgroundClass = "rainy";
    } else if (weatherType.includes("thunderstorm")) {
      backgroundClass = "storm";
    } else if (weatherType.includes("snow")) {
      backgroundClass = "snowy";
    } else if (
      weatherType.includes("mist") ||
      weatherType.includes("fog") ||
      weatherType.includes("haze")
    ) {
      backgroundClass = "foggy";
    } else if (weather.wind.speed > 8) {
      backgroundClass = "windy";
    }
  }

  return (
    <div className={`container ${backgroundClass}`}>
      <div className="weather-box">
        <h1>🌦 Weather App</h1>

        <form onSubmit={getWeather}>
          <input
            type="text"
            name="userInput"
            placeholder="Enter city name..."
          />

          <button type="submit">
            Search
          </button>
        </form>

        {error && (
          <h3 className="error">{error}</h3>
        )}

        {weather && (
          <div className="weather-card">

            <h2>
              {weather.name}, {weather.sys.country}
            </h2>

            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="Weather Icon"
            />

            <h1>{weather.main.temp}°C</h1>

            <div className="details">

              <p>
                🌤 <strong>Condition:</strong>{" "}
                {weather.weather[0].main}
              </p>

              <p>
                📝 <strong>Description:</strong>{" "}
                {weather.weather[0].description}
              </p>

              <p>
                🌡 <strong>Feels Like:</strong>{" "}
                {weather.main.feels_like}°C
              </p>

              <p>
                💧 <strong>Humidity:</strong>{" "}
                {weather.main.humidity}%
              </p>

              <p>
                🌫 <strong>Pressure:</strong>{" "}
                {weather.main.pressure} hPa
              </p>

              <p>
                🌬 <strong>Wind Speed:</strong>{" "}
                {weather.wind.speed} m/s
              </p>

              <p>
                👀 <strong>Visibility:</strong>{" "}
                {weather.visibility / 1000} km
              </p>

              <p>
                🌅 <strong>Sunrise:</strong>{" "}
                {new Date(
                  weather.sys.sunrise * 1000
                ).toLocaleTimeString()}
              </p>

              <p>
                🌇 <strong>Sunset:</strong>{" "}
                {new Date(
                  weather.sys.sunset * 1000
                ).toLocaleTimeString()}
              </p>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}