// src/routes.js
import { createBrowserRouter } from "react-router";
import Index from "../components/pages/index.jsx";
import Episodes from "../components/pages/episodes.jsx";
import Characters from "../components/pages/characters.jsx";
import Ubications from "../components/pages/ubications.jsx";
import { CharactersProvider } from "../context/characters.jsx";
import { EpisodesProvider } from "../context/episodes.jsx";
import { UbicationsProvider } from "../context/ubications.jsx";
import About from "../components/pages/about.jsx";


const router = createBrowserRouter([
  {
    path: "/TheSimpsonsUniverse",
    element: <CharactersProvider>
    <Index/>
    </CharactersProvider>,
  },
  {
    path: "/TheSimpsonsUniverse/characters",
    element: <CharactersProvider>
    <Characters/>
    </CharactersProvider>,
  },
  {
    path: "/TheSimpsonsUniverse/episodes",
    element: <EpisodesProvider>
    <Episodes/>
    </EpisodesProvider>,
  },
  {
    path: "/TheSimpsonsUniverse/ubications",
    element: <UbicationsProvider>
    <Ubications/>
    </UbicationsProvider>,
  },
  {
    path: "/TheSimpsonsUniverse/about",
    element: <About/>,
  },
  {
    path: "/TheSimpsonsUniverse/*",
    element: <CharactersProvider>
      <Index/>
    </CharactersProvider>,
  },
]);

export default router;
