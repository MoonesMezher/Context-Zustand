import { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const Footer = () => {
    const { lang, setLang, toggleLanguage } = useContext(LanguageContext);
    
    return (
        <div>
            <button onClick={toggleLanguage}>Lang</button>
            <p>{lang}</p>
        </div>
    )
}

export default Footer