import { Link, NavLink, useNavigate } from "react-router";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import CartWidget from "./CartWidget";

function Navbar() {
    const navigate = useNavigate()
    const { getCartQuantity } = useContext(CartContext)
    const cartQuantity = getCartQuantity();

    return (
        <header className='flex justify-between items-center px-10 py-5 mb-4 '>
            <div>

            </div>
            <h1
                className='cursor-pointer'
                onClick={() => navigate("/")}
            >
                <span className="block text-3xl font-bold">
                    ELEMENTO.
                </span>

                <span className="block text-sm text-gray-500">
                    Muebles & Decoración
                </span>
            </h1>
            <nav className=' gap-3 flex'>
                <NavLink to='/cart'
                    className={({ isActive }) => isActive ? 'bg-black text-white px-3 py-2 rounded' : 'px-3 py-2'}
                ><CartWidget />
                </NavLink>
            </nav>
        </header>
    )
}

export default Navbar; 