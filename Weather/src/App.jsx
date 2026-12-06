import { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import useLocalStorage from "./hooks/useLocalStorage";

export default function App() {
  const [unit, setUnit] = useLocalStorage("weather-unit", "C");
  const [theme, setTheme] = useLocalStorage("weather-theme", "light");
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <>
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
      />
      <Routes>
        <Route path="/" element={<Home unit={unit} onToggleUnit={() => setUnit(unit === "C" ? "F" : "C")} />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<main className="page"><h1>Page not found</h1></main>} />
      </Routes>
    </>
  );
}
