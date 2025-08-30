import { createContext, useContext } from "react";
import { useState } from "react";

const DarkContext = createContext();

export const useDarkContext = () => {
    return useContext(DarkContext)
};

export function DarkContextProvider({children}){
    const [darkMode,setDarkMode] = useState(false);
    function toggleDarkMode(){
        setDarkMode(prev => !prev)
    }
    return(
        <DarkContext.Provider value={{
            darkMode,
            toggleDarkMode
        }}>
        {children}
        </DarkContext.Provider>
    )
}
