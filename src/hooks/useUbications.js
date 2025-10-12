import { useContext } from "react";
import { UbicationsContext } from "../context/ubications";

export function useUbications() {
    const { page, setPage, ubications, numPages } = useContext(UbicationsContext);
    if (!ubications) {
        throw new Error("useUbications must be used within a UbicationsProvider");
    }
    return { setPage, page, ubications, numPages };
}