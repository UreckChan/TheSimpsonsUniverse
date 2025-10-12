import { createContext, useEffect, useState } from "react";
import { LOCATION_ENDPOINT } from "../configs/config";
import axios from "axios";

export const UbicationsContext = createContext();

export function UbicationsProvider({ children }) {
    // Recuperamos la página guardada o usamos 1 por defecto
    const savedPage = localStorage.getItem("currentUbicationPage");
    const [page, setPage] = useState(savedPage ? Number(savedPage) : 1);

    const [ubications, setUbications] = useState([]);
    const [numPages, setNumPages] = useState(1);

    const fetchData = async (pageToFetch) => {
        try {
            const response = await axios.get(LOCATION_ENDPOINT + pageToFetch);
            setUbications(response.data.results);
            setNumPages(response.data.pages);

            // Guardamos en localStorage
            localStorage.setItem(`ubications_page_${pageToFetch}`, JSON.stringify(response.data.results));
            localStorage.setItem("numPagesUbications", response.data.pages);
            localStorage.setItem("currentUbicationPage", pageToFetch);
        } catch (error) {
            console.error("Error fetching ubications:", error);
        }
    };

    useEffect(() => {
        // Revisamos cache para la página actual
        const cachedUbications = localStorage.getItem(`ubications_page_${page}`);
        const cachedNumPages = localStorage.getItem("numPagesUbications");

        if (cachedUbications) {
            setUbications(JSON.parse(cachedUbications));
        } else {
            fetchData(page);
        }

        if (cachedNumPages) setNumPages(Number(cachedNumPages));
        // Guardamos la página actual
        localStorage.setItem("currentUbicationPage", page);
    }, [page]);

    return (
        <UbicationsContext.Provider value={{ page, setPage, ubications, numPages }}>
            {children}
        </UbicationsContext.Provider>
    );
}
