// src/routes.js
import { createBrowserRouter } from "react-router";
import Index from "../components/index.jsx";
import Episodes from "../components/episodes.jsx";
import Characters from "../components/characters.jsx";
import Ubications from "../components/ubications.jsx";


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
