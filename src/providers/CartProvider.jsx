import { CartContext } from "../context/CartContext"
import { useState } from "react"

function CartProvider({ children }) {
    const [cart, setCart] = useState([])

    const clearCart = () => {
        setCart([])
    }

    const addToCart = (product) => {
        setCart([...cart, product])
    }
    const removeFromCart = (id) => {
        setCart(cart.filter(prod => prod.id !== id))
    }
    const getTotal = () => {
        return cart.reduce(
            (acc, prod) =>
                acc + (Number(prod.price) * (prod.quantity || 1)),
            0
        )
    }

    const getCartQuantity = () => cart.length
    return (
        <CartContext.Provider value={{ addToCart, cart, getCartQuantity, removeFromCart, getTotal, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider