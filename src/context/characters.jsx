import React from "react";
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { CHARACTER_ENDPOINT } from "../configs/config";

export const CharactersContext = createContext();

export function CharactersProvider({ children }) {
    const [page, setPage] = useState(Number(localStorage.getItem("currentCharacterPage")) || 1);
    const [characters, setCharacters] = useState([]);
    const [numPages, setNumPages] = useState(1);

    const fetchData = async (pageToFetch) => {
        try {
            const response = await axios.get(CHARACTER_ENDPOINT + pageToFetch);
            setCharacters(response.data.results);
            setNumPages(response.data.pages);

            // Guardamos la página y los datos en localStorage
            localStorage.setItem(`characters_page_${pageToFetch}`, JSON.stringify(response.data.results));
            localStorage.setItem("numPages", response.data.pages);
        } catch (error) {
            console.error("Error fetching characters:", error);
        }
    };

    useEffect(() => {
        localStorage.setItem("currentCharacterPage", page);
        // Intentamos jalar del cache primero
        const cachedCharacters = localStorage.getItem(`characters_page_${page}`);
        const cachedNumPages = localStorage.getItem("numPages");

        if (cachedCharacters) {
            setCharacters(JSON.parse(cachedCharacters));
        } else {
            fetchData(page);
        }

        if (cachedNumPages) setNumPages(Number(cachedNumPages));
        
    }, [page]);

    return (
        <CharactersContext.Provider value={{ characters, page, setPage, numPages }}>
            {children}
        </CharactersContext.Provider>
    );
}
