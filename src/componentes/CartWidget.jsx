import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function CartWidget() {
    const { getCartQuantity } = useContext(CartContext);

    return (
        <span>
            Carrito ({getCartQuantity()})
        </span>
    );
}

export default CartWidget;