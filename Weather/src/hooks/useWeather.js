import { useState, useEffect } from "react";

const API_URL = "https://api.open-meteo.com/v1/forecast";

// Fetches current weather whenever latitude/longitude change.
// The dependency array holds only primitive numbers, so the effect
// re-runs when the city changes and never causes an infinite loop.
export default function useWeather(lat, lon) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const url =
          `${API_URL}?latitude=${lat}&longitude=${lon}` +
          `&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`;
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        const data = await res.json();
        setWeather({
          tempC: data.current.temperature_2m,
          humidity: data.current.relative_humidity_2m,
          code: data.current.weather_code,
          wind: data.current.wind_speed_10m,
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Could not load weather. Check your connection and try again.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort(); // cancel stale request on city change/unmount
  }, [lat, lon]);

  return { weather, loading, error };
}
