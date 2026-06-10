import { useCart } from "../custom-hooks/useCart"
import { toast } from "react-toastify"

function CartMap() {
    const { cart, removeFromCart } = useCart()
    return (
        <div className=' p-5 mb-5'>
            {cart.map((prod) => (
                <div key={prod.id} className='flex gap-5 mb-5 border-b border-gray-300 pb-5'>
                    <img src={prod.image} alt={prod.name} className='w-52 h-52 object-cover' />
                    <div className='mb-5 flex flex-col gap-5 flex-1 p-5'>
                        <p className='font-medium uppercase'>{prod.name}</p>
                        <p>{prod.category}</p>
                        <p className='text-gray-600'>{prod.description}</p>
                        <p>Precio: ${Number(prod.price).toLocaleString("es-AR")}</p>
                        <p>Cantidad: {prod.quantity || 1}</p>
                        <p className="font-medium">Subtotal: $ {(Number(prod.price) * (prod.quantity || 1)).toLocaleString("es-AR")}</p>
                        <div className='flex items-center gap-6 mt-auto'>
                            <button className='bg-black hover:bg-gray-800 transition text-white p-2 mt-2' onClick={() => {
                                removeFromCart(prod.id)
                                toast.info("Producto eliminado del carrito")
                            }}>
                                Eliminar
                            </button>


                        </div>

                    </div>
                </div>
            ))}
        </div>
    )
}
export default CartMap