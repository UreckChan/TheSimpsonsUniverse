import { createContext, useEffect, useState } from "react";
import { EPISODE_ENDPOINT } from "../configs/config";
import axios from "axios";

export const EpisodesContext = createContext();

export function EpisodesProvider({ children }) {
    // Recuperamos la página guardada o usamos 1 por defecto
    const savedPage = localStorage.getItem("currentEpisodePage");
    const [page, setPage] = useState(savedPage ? Number(savedPage) : 1);

    const [episodes, setEpisodes] = useState([]);
    const [numPages, setNumPages] = useState(1);

    const fetchData = async (pageToFetch) => {
        try {
            const response = await axios.get(EPISODE_ENDPOINT + pageToFetch);
            setEpisodes(response.data.results);
            setNumPages(response.data.pages);

            // Guardamos en localStorage
            localStorage.setItem(`episodes_page_${pageToFetch}`, JSON.stringify(response.data.results));
            localStorage.setItem("numPagesEpisodes", response.data.pages);
            localStorage.setItem("currentEpisodePage", pageToFetch);
        } catch (error) {
            console.error("Error fetching episodes:", error);
        }
    };

    useEffect(() => {
        // Revisamos cache para la página actual
        const cachedEpisodes = localStorage.getItem(`episodes_page_${page}`);
        const cachedNumPages = localStorage.getItem("numPagesEpisodes");

        if (cachedEpisodes) {
            setEpisodes(JSON.parse(cachedEpisodes));
        } else {
            fetchData(page);
        }

        if (cachedNumPages) setNumPages(Number(cachedNumPages));
        // Guardamos la página actual
        localStorage.setItem("currentEpisodePage", page);
    }, [page]);

    return (
        <EpisodesContext.Provider value={{ page, setPage, episodes, numPages }}>
            {children}
        </EpisodesContext.Provider>
    );
}
