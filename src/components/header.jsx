import { useState } from "react";
import { useTheme } from "../hooks/useTheme";
import { NavLink } from "react-router";
import { useLenguaje } from "../hooks/useLenguaje";

const Header = () => {
  const { theme, setTheme } = useTheme()
  const { dataLenguaje, lenguaje, setLenguaje } = useLenguaje();
  const [open, setOpen] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
  <header className="bg-background sticky z-10 top-0 flex justify-between items-center py-[1.2rem] px-[2rem]">
      <div className="flex items-center gap-[0.75rem]">
        <svg
          className="logo h-8 w-8"
          fill="none"
          viewBox="0 0 48 48"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M24 45.8096C19.6865 45.8096 15.4698 44.5305 11.8832 42.134C8.29667 39.7376 5.50128 36.3314 3.85056 32.3462C2.19985 28.361 1.76794 23.9758 2.60947 19.7452C3.451 15.5145 5.52816 11.6284 8.57829 8.5783C11.6284 5.52817 15.5145 3.45101 19.7452 2.60948C23.9758 1.76795 28.361 2.19986 32.3462 3.85057C36.3314 5.50129 39.7376 8.29668 42.134 11.8833C44.5305 15.4698 45.8096 19.6865 45.8096 24L24 24L24 45.8096Z"
            fill="currentColor"
          ></path>
        </svg>
        <h2 className="text-[1.25rem] font-[700] nowrap">{dataLenguaje["page-name"]}</h2>
      </div>

      {/* Botón hamburguesa visible solo en móviles */}
      <button className="hamburger block md:hidden bg-none border-none text-[1.5rem] cursor-pointer " onClick={() => setOpen(!open)}>
        ☰
      </button>

      {/* Menú */}
      <div className={`menu ${open ? "open" : ""}  flex flex-row items-center gap-[1rem]`}>
 
<nav className="navigation flex items-center gap-[1rem]">
  <NavLink
    to="/TheSimpsonsUniverse"
    className={({ isActive }) =>
      isActive
        ? "text-primary font-semibold border-b-2 border-primary pointer-events-none opacity-70"
        : "text-foreground hover:text-primary transition"
    }
  >
    {dataLenguaje["header"]["home"][lenguaje]}
  </NavLink>

  <NavLink
    to="/TheSimpsonsUniverse/characters"
    className={({ isActive }) =>
      isActive
        ? "text-primary font-semibold border-b-2 border-primary pointer-events-none opacity-70"
        : "text-foreground hover:text-primary transition"
    }
  >
    {dataLenguaje["header"]["characters"][lenguaje]}
  </NavLink>

  <NavLink
    to="/TheSimpsonsUniverse/episodes"
    className={({ isActive }) =>
      isActive
        ? "text-primary font-semibold border-b-2 border-primary pointer-events-none opacity-70"
        : "text-foreground hover:text-primary transition"
    }
  >
    {dataLenguaje["header"]["episodes"][lenguaje]}
  </NavLink>

  <NavLink
    to="/TheSimpsonsUniverse/ubications"
    className={({ isActive }) =>
      isActive
        ? "text-primary font-semibold border-b-2 border-primary pointer-events-none opacity-70"
        : "text-foreground hover:text-primary transition"
    }
  >
    {dataLenguaje["header"]["ubications"][lenguaje]}
  </NavLink>
  <NavLink
    to="/TheSimpsonsUniverse/about"
    className={({ isActive }) =>
      isActive
        ? "text-primary font-semibold border-b-2 border-primary pointer-events-none opacity-70"
        : "text-foreground hover:text-primary transition"
    }
  >
    {dataLenguaje["header"]["about"][lenguaje]}
  </NavLink>
</nav>



        <div className="settings flex items-center gap-[1rem]">
          {/* Botón para tema */}
          <button onClick={toggleTheme} className="theme-toggle rounded-md cursor-pointer text-[1.25rem] p-1 hover:scale-110">
              {theme === "light" ? (
              <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              fill="currentColor" 
              viewBox="0 0 24 24">
                <path d="M12 18a6 6 0 100-12 6 6 0 000 12zm0-16a1 1 0 011 1v2a1 1 0 01-2 0V3a1 1 0 011-1zm0 18a1 1 0 011 1v2a1 1 0 01-2 0v-2a1 1 0 011-1zm10-9a1 1 0 01-1 1h-2a1 1 0 110-2h2a1 1 0 011 1zM6 12a1 1 0 01-1 1H3a1 1 0 110-2h2a1 1 0 011 1zm12.364 7.364a1 1 0 01-1.414 1.414l-1.414-1.414a1 1 0 011.414-1.414l1.414 1.414zm-12.728 0l1.414-1.414a1 1 0 011.414 1.414L7.05 20.778a1 1 0 01-1.414-1.414zM17.778 7.05a1 1 0 11-1.414 1.414L14.95 7.05A1 1 0 0116.364 5.636l1.414 1.414zM7.05 7.05a1 1 0 000 1.414L8.464 9.88A1 1 0 109.88 8.464L8.464 7.05A1 1 0 007.05 7.05z"></path>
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
            <div className="lang-toggle flex rounded-[0.5rem]">
              <button
                onClick={() => setLenguaje("es")}
                className={`bg-none border-none cursor-pointer text-[1rem] px-[0.5rem] py-[0.2rem] rounded-[0.4rem] hover:scale-110 ${
                  lenguaje === "es" ? "active" : ""
                }`}
              >
              🇲🇽
            </button>
            <button
              onClick={() => setLenguaje("en")}
              className={`bg-none border-none cursor-pointer text-[1rem] px-[0.5rem] py-[0.2rem] rounded-[0.4rem] hover:scale-110 ${
                lenguaje === "en" ? "active" : ""
              }`}
            >
              🇺🇸
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
