import { useContext } from "react";
import { EpisodesContext } from "../context/episodes";

export function useEpisodes() {
    const { setPage, episodes, numPages, page } = useContext(EpisodesContext);
    if (!episodes) {
        throw new Error("useEpisodes must be used within a EpisodesProvider");
    }
    return { episodes, setPage, numPages, page };
}