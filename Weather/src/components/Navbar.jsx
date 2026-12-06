import { NavLink } from "react-router-dom";

export default function Navbar({ theme, onToggleTheme }) {
  return (
    <header className="navbar">
      <span className="brand">Skyline Weather</span>
      <nav aria-label="Main">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </nav>
      <button className="btn ghost" onClick={onToggleTheme} aria-pressed={theme === "dark"}>
        {theme === "dark" ? "Light mode" : "Dark mode"}
      </button>
    </header>
  );
}
