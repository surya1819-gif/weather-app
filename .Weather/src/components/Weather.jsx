
import React,{useState}from "react";
import "./Weather.css";

import search_icon from '../assets/search.png';
import clear_icon from '../assets/clear-sky.png';
import drizzle_icon from '../assets/drizzle.png';
import humidity_icon from '../assets/humidity.png';
import rainy_icon from '../assets/rainy-day.png';
import snow_icon from '../assets/snow.png';
import sunny_icon from '../assets/sunny.png';
import wind_icon from '../assets/wind.png';

const Weather = () => {
// Map Open-Meteo weather codes to local icon imports
const getWeatherIcon = (code) => {
  if (code === 0) return sunny_icon; // Clear sky
  if (code >= 1 && code <= 3) return clear_icon; // Mainly clear
  if (code >= 45 && code <= 48) return drizzle_icon; // Fog / drizzle icon if you want
  if (code >= 51 && code <= 57) return drizzle_icon; // Drizzle
  if (code >= 61 && code <= 67) return rainy_icon;   // Rain
  if (code >= 71 && code <= 77) return snow_icon;    // Snow
  if (code >= 80 && code <= 82) return rainy_icon;   // Showers
  if (code >= 85 && code <= 86) return snow_icon;    // Snow showers
  if (code >= 95 && code <= 99) return rainy_icon;   // Thunderstorms
  return clear_icon; // fallback
};

     const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [weather, setWeather] = useState({
    temp: "--",
    name: "Hyderabad",
    humidity: "--",
    wind: "--",
   icon: clear_icon,
   
  });

  // Helper: format degrees
  const fmtTemp = (t) => (t == null ? "--" : `${Math.round(t)}°C`);

  // Main fetch function: geocode -> weather
  const fetchWeather = async (city) => {
    if (!city) return;
    setLoading(true);
    setError("");
    try {
      // 1) Geocoding
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          city
        )}&count=1`
      );
      if (!geoRes.ok) throw new Error("Failed to find location");
      const geoData = await geoRes.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found");
      }
      const place = geoData.results[0];
      const lat = place.latitude;
      const lon = place.longitude;
      const placeName = place.name + (place.country ? ", " + place.country : "");

      // 2) Weather fetch (current_weather + hourly humidity)
      // timezone=auto returns times in the location's timezone which helps matching times
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m&timezone=auto`
      );
      if (!weatherRes.ok) throw new Error("Failed to fetch weather");
      const weatherData = await weatherRes.json();

      // current_weather has time, temperature, windspeed
      const current = weatherData.current_weather || null;

      // hourly.relativehumidity_2m and hourly.time arrays
      const hourly = weatherData.hourly || {};
      const humidityArray = hourly.relativehumidity_2m || [];
      const timeArray = hourly.time || [];

      // Find humidity matching current time (exact string match). Fallback to nearest index 0.
      let humidityValue = "--";
      if (current && timeArray.length && humidityArray.length) {
        const idx = timeArray.indexOf(current.time);
        if (idx >= 0) {
          humidityValue = humidityArray[idx];
        } else {
          // fallback: try to find nearest hour by comparing timestamps
          // convert to Date objects and pick the closest
          const currMs = new Date(current.time).getTime();
          let bestIdx = 0;
          let bestDiff = Infinity;
          for (let i = 0; i < timeArray.length; i++) {
            const tMs = new Date(timeArray[i]).getTime();
            const diff = Math.abs(tMs - currMs);
            if (diff < bestDiff) {
              bestDiff = diff;
              bestIdx = i;
            }
          }
          humidityValue = humidityArray[bestIdx];
        }
      }

      setWeather({
  temp: current ? current.temperature : "--",
  name: placeName,
  humidity: humidityValue,
  wind: current ? current.windspeed : "--",
  icon: current ? getWeatherIcon(current.weathercode) : clear_icon,
});

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!query.trim()) return;
    fetchWeather(query.trim());
  };

  // Also fetch default (Hyderabad) on first render if you want:
  React.useEffect(() => {
    fetchWeather("Hyderabad");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="weather">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search city"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter") handleSearch(); }}
        />
        <img
          src={search_icon}
          alt="search"
          onClick={handleSearch}
          style={{ cursor: "pointer" }}
        />
      </div>

      {/* weather icon (fallback) */}
      <img src={weather.icon} alt="Weather icon" className="weather-icon" />

      <p className="temperature">{fmtTemp(weather.temp)}</p>
      <p className="location">{weather.name}</p>

      <div className="weather-data">
        <div className="col">
          <img src={humidity_icon} alt="Humidity" />
          <div>
            <p>{weather.humidity === "--" ? "--" : `${weather.humidity}%`}</p>
            <span>Humidity</span>
          </div>
        </div>

        <div className="col">
          <img src={wind_icon} alt="Wind" />
          <div>
            <p>{weather.wind === "--" ? "--" : `${weather.wind} km/h`}</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>

      {loading && <p style={{ fontSize: 12, marginTop: 8 }}>Loading...</p>}
      {error && <p style={{ fontSize: 12, marginTop: 8, color: "#ffd1d1" }}>{error}</p>}
    </div>
  );

}
export default Weather
