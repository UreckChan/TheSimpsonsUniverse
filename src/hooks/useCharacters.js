import { useContext } from "react";
import { CharactersContext } from "../context/characters";

export function useCharacters() {
    const { setPage, characters, numPages, page } = useContext(CharactersContext);
    if (!characters) {
        throw new Error("useCharacters must be used within a CharactersProvider");
    }
    return { characters, setPage, numPages, page };
}