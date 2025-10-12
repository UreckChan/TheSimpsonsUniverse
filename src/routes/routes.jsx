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
import { HOME } from "../configs/config.js";



const router = createBrowserRouter([
  {
    path: `${HOME}/`,
    element: <CharactersProvider>
    <Index/>
    </CharactersProvider>,
  },
  {
    path: `${HOME}/characters`,
    element: <CharactersProvider>
    <Characters/>
    </CharactersProvider>,
  },
  {
    path: `${HOME}/episodes`,
    element: <EpisodesProvider>
    <Episodes/>
    </EpisodesProvider>,
  },
  {
    path: `${HOME}/ubications`,
    element: <UbicationsProvider>
    <Ubications/>
    </UbicationsProvider>,
  },
  {
    path: `${HOME}/about`,
    element: <About/>,
  },
  {
    path: `${HOME}*`,
    element: <CharactersProvider>
      <Index/>
    </CharactersProvider>,
  },
]);

export default router;
