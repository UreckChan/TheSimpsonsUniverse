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
    element: <EpisodesProvider>
    <Episodes/>
    </EpisodesProvider>,
  },
  {
    path: "/ubications",
    element: <UbicationsProvider>
    <Ubications/>
    </UbicationsProvider>,
  },
  {
    path: "/about",
    element: <About/>,
  },
  {
    path: "*",
    element: <CharactersProvider>
      <Index/>
    </CharactersProvider>,
  },
]);

export default router;
