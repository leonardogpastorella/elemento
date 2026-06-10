import { useState } from "react"
import { useCart } from "../custom-hooks/useCart"
import { createOrder } from "../firebase/db"
import { serverTimestamp } from "firebase/firestore"
import { toast } from "react-toastify"

function Checkout() {
    const { cart, clearCart } = useCart()

    const [orderId, setOrderId] = useState("")

    const handleCreateOrder = async (e) => {
        e.preventDefault()

        const form = e.target
        const name = form.name.value
        const email = form.email.value
        const phone = form.phone.value
        const address = form.address.value


        const id = await createOrder({
            name,
            email,
            phone,
            address,
            items: cart,
            time: serverTimestamp()
        })

        setOrderId(id)
        clearCart()
        toast.success("¡Compra realizada con éxito!")
    }

    return (
        <div>
            {orderId && (
                <div className="bg-green-100 border border-green-400 text-green-700 p-4 mb-5 rounded">
                    <p className="font-semibold">¡Compra realizada con éxito!</p>
                    <p>ID de orden: {orderId}</p>
                </div>
            )}
            <form className='flex flex-col gap-5 p-3 ' onSubmit={handleCreateOrder}>
                <input id='name' className='p-3 border' type="text" placeholder="Nombre" required />
                <input id='email' className='p-3 border' type="email" placeholder="Email" required />
                <input id='phone' className='p-3 border' type="text" placeholder="Teléfono" required />
                <input id='address' className='p-3 border' type="text" placeholder="Dirección" required />
                <button className='bg-black text-white px-4 py-2'>Finalizar Compra</button>
            </form>
        </div>
    )

}
export default Checkout