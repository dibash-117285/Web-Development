import { useState } from "react";
import { CITIES } from "../data/cities";
import useWeather from "../hooks/useWeather";
import WeatherCard from "../components/WeatherCard";

export default function Home({ unit, onToggleUnit }) {
  const [cityName, setCityName] = useState(CITIES[0].name); // default city
  const city = CITIES.find((c) => c.name === cityName);
  const { weather, loading, error } = useWeather(city.lat, city.lon);

  return (
    <main className="page">
      <h1>Current weather</h1>
      <div className="controls">
        <div className="field">
          <label htmlFor="city">City</label>
          <select id="city" value={cityName} onChange={(e) => setCityName(e.target.value)}>
            {CITIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
        <button className="btn" onClick={onToggleUnit}>
          Switch to °{unit === "C" ? "F" : "C"}
        </button>
      </div>

      {loading && <p role="status">Loading weather…</p>}
      {error && <p role="alert" className="error">{error}</p>}
      {!loading && !error && weather && (
        <WeatherCard city={city} weather={weather} unit={unit} />
      )}
    </main>
  );
}
