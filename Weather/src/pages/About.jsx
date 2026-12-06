export default function About() {
  return (
    <main className="page">
      <h1>About this app</h1>
      <p>
        Skyline Weather shows live conditions for cities around the world. It is a
        learning project that covers routing, data fetching, and saved settings in React.
      </p>
      <h2>Built with</h2>
      <ul>
        <li><strong>React 18</strong> for components, state, and effects</li>
        <li><strong>React Router 6</strong> for navigation without page reloads</li>
        <li><strong>Vite</strong> for the dev server and build</li>
        <li><strong>Open-Meteo API</strong> for free weather data (no API key)</li>
        <li><strong>localStorage</strong> to remember your theme and temperature unit</li>
      </ul>
    </main>
  );
}
