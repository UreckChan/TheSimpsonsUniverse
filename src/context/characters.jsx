import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { CHARACTER_ENDPOINT } from "../configs/config";

export const CharactersContext = createContext();

export function CharactersProvider({ children }) {
    const [page, setPage] = useState(1);
    const [characters, setCharacters] = useState([]);
    const [numPages, setNumPages] = useState(1);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get(CHARACTER_ENDPOINT+page);
                setCharacters(response.data.results);
                setNumPages(response.data.pages);
            } catch (error) {
                console.error("Error fetching characters:", error);
            }
        };
        fetchData();
        
    }, []);



    return (
        <CharactersContext.Provider value={{ characters, setPage }}>
            {children}
        </CharactersContext.Provider>
    );
}