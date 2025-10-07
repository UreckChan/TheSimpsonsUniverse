import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { NavLink } from "react-router";

const Header = () => {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <header>
      <div className="logo">
        <svg
          className="h-8 w-8"
          fill="none"
          viewBox="0 0 48 48"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
            fill="currentColor"
          ></path>
        </svg>
        <h2>Springfield Explorer</h2>
      </div>

      {/* Botón hamburguesa visible solo en móviles */}
      <button className="hamburger" onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* Menú */}
      <div className={`menu ${open ? "open" : ""}`}>
        <nav className="navigation">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/characters">Personajes</NavLink>
          <NavLink to="/episodes">Episodios</NavLink>
          <NavLink to="/ubications">Ubications</NavLink>
        </nav>

        <div className="settings">
          {/* Botón para tema */}
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === "light" ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 18a6 6 0 100-12 6 6 0 000 12zm0-16a1 1 0 011 1v2a1 1 0 01-2 0V3a1 1 0 011-1z" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M21.75 15.5a9 9 0 01-12.25-12.25A9 9 0 1021.75 15.5z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
