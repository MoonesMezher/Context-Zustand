import { createContext, useEffect, useState } from "react"

const LanguageContext = createContext();

const LanguageContextProvider = ({children}) => {
    const [lang, setLang] = useState(
        localStorage.getItem("language")
        ||
        "EN"
    );

    const toggleLanguage = () => {
        setLang(lang === "EN"? "AR": "EN");
    }

    useEffect(() => {
        localStorage.setItem("language", lang)
    }, [lang])
    return (
        <LanguageContext.Provider value={{ lang, setLang, toggleLanguage }}>
            {children}
        </LanguageContext.Provider>
    )
}

export { LanguageContextProvider, LanguageContext }