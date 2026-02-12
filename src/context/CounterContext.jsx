import { createContext, useEffect, useState } from "react";

const CounterContext = createContext();

const CounterContextProvider = ({children}) => {
    const [count, setCount] = useState(
        +localStorage.getItem("count")
        ||
        0
    );

    useEffect(() => {
        localStorage.setItem("count", count);
    }, [count]);

    return (
        <CounterContext.Provider value={{ count, setCount }}>
            {children}
        </CounterContext.Provider>
    )
}

export { CounterContextProvider, CounterContext }