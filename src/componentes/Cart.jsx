import { useCart } from "../custom-hooks/useCart"
import { useNavigate } from "react-router"
import CartMap from "./CartMap"


function Cart() {
    const { cart, getTotal } = useCart()
    const navigate = useNavigate()
    if (cart.length === 0) {
        return (
            <div className="p-5">
                <h2 className='font-bold text-4xl uppercase mb-10'>
                    Carrito
                </h2>

                <p className="text-gray-500 mb-5">
                    Tu carrito está vacío.
                </p>

                <button
                    className="bg-black text-white px-6 py-3"
                    onClick={() => navigate("/")}
                >
                    Explorar productos
                </button>
            </div>
        )
    }


    return (
        <div className="p-5">
            <h2 className='font-bold text-4xl uppercase mb-10' >Carrito</h2>
            <div className='grid grid-cols-[2fr_1fr] gap-8 mt-5'>
                <CartMap cart={cart} />
                <div className='bg-gray-100 p-6 rounded-lg h-fit sticky top-5'>
                    <h2 className='text-2xl font-semibold mb-6'>
                        Resumen de compra
                    </h2>

                    <div className='flex justify-between mb-3'>
                        <span>Subtotal</span>
                        <p>${getTotal().toLocaleString("es-AR")}</p>
                    </div>

                    <div className='flex justify-between mb-3'>
                        <span>Envío</span>
                        <span>Gratis</span>
                    </div>

                    <hr className='my-4' />

                    <div className='flex justify-between text-xl font-semibold mb-5'>
                        <span>Total</span>
                        <p>${getTotal().toLocaleString("es-AR")}</p>
                    </div>

                    <button
                        className='bg-black text-white w-full py-3 uppercase hover:bg-gray-800 transition'
                        onClick={() => navigate("/checkout")}
                    >
                        Finalizar compra
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Cart