// src/routes.js
import { createBrowserRouter } from "react-router";
import Index from "../components/pages/index.jsx";
import Episodes from "../components/pages/episodes.jsx";
import Characters from "../components/pages/characters.jsx";
import Ubications from "../components/pages/ubications.jsx";


const router = createBrowserRouter([
  {
    path: "/",
    Component: Index,
  },
  {
    path: "/characters",
    Component: Characters,
  },
  {
    path: "/episodes",
    Component: Episodes,
  },
  {
    path: "/ubications",
    Component: Ubications,
  },
]);

export default router;
