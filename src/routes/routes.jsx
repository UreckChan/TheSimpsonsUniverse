// src/routes.js
import { createBrowserRouter } from "react-router";
import Index from "../components/pages/index.jsx";
import Episodes from "../components/pages/episodes.jsx";
import Characters from "../components/pages/characters.jsx";
import Ubications from "../components/pages/ubications.jsx";
import { CharactersProvider } from "../context/characters.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    element: <CharactersProvider>
    <Index/>
    </CharactersProvider>,
  },
  {
    path: "/characters",
    element: <CharactersProvider>
    <Characters/>
    </CharactersProvider>,
  },
  {
    path: "/episodes",
    element: <CharactersProvider>
    <Episodes/>
    </CharactersProvider>,
  },
  {
    path: "/ubications",
    element: <CharactersProvider>
    <Ubications/>
    </CharactersProvider>,
  },
  {
    path: "*",
    element: <CharactersProvider>
      <Index/>
    </CharactersProvider>,
  },
]);

export default router;
