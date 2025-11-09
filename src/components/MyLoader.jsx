import { createContext, useState, useContext } from "react";

const LoaderContext = createContext();
export const useLoader = () => useContext(LoaderContext);

const MyLoader = ({children}) => {
    const [loading, setLoading] = useState(false);
    const hideLoader = () => setLoading(false);
    const showLoader = () => setLoading(true);
    return(
        <LoaderContext.Provider value={{ loading, showLoader, hideLoader }}>
            {children}
        </LoaderContext.Provider>
    )

}

export default MyLoader