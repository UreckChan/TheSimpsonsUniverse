import { createContext } from "react";

export const CharactersContext = createContext();

export function CharactersProvider({ children }) {

    return (
        <CharactersContext.Provider value={{  }}>
            {children}
        </CharactersContext.Provider>
    );
}