import { Link } from "react-router-dom"
import { CounterContext } from "../context/CounterContext";
import { useContext } from "react";

const Header = () => {
    const { count } = useContext(CounterContext);

    return (
        <header className={`flex p-4 container mx-auto bg-red-500 justify-between items-center`}>
            <div>Logo - {count}</div>
            <nav>
                <ul className="flex gap-2 items-center">
                    <li className="bg-green-500 p-1 cursor-pointer rounded-[10px] duration-300 hover:bg-yellow-500">
                        <Link to={"/"}>Home</Link>
                    </li>
                    <li className="bg-green-500 p-1 cursor-pointer rounded-[10px] duration-300 hover:bg-yellow-500">
                        <Link to={"/products"}>Products</Link>
                    </li>
                    <li className="bg-green-500 p-1 cursor-pointer rounded-[10px] duration-300 hover:bg-yellow-500">
                        <Link to={"/cart"}>Cart</Link>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Header