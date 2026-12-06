import { convertTemp, describeWeather } from "../utils/weatherCodes";

export default function WeatherCard({ city, weather, unit }) {
  const temp = Math.round(convertTemp(weather.tempC, unit));
  return (
    <section className="card" aria-live="polite">
      <h2>{city.name}, <span className="muted">{city.country}</span></h2>
      <p className="temp">{temp}°{unit}</p>
      <p className="conditions">{describeWeather(weather.code)}</p>
      <dl className="stats">
        <div><dt>Humidity</dt><dd>{weather.humidity}%</dd></div>
        <div><dt>Wind</dt><dd>{weather.wind} km/h</dd></div>
      </dl>
    </section>
  );
}
