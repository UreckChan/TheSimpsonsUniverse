import { createContext } from "react";

export const ApiSimpsonsContext = createContext();

export const ApiSimpsonsProvider = ({ children }) => {

    return (
        <ApiSimpsonsContext.Provider value={{}}>
            {children}
        </ApiSimpsonsContext.Provider>
    );
};
