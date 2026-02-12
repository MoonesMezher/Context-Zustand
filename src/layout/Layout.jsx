import useTheme from "../store/Theme";
import Footer from "./Footer"
import Header from "./Header"

const Layout = ({ children }) => {
    const { theme } = useTheme();

    return (
        <>
            <Header/>
            <h3 className="mx-auto text-center">{theme}</h3>
            <main className="bg-[#eee] min-h-[300px] container mx-auto">
                {children}
            </main>
            <Footer/>
        </>
    )
}

export default Layout