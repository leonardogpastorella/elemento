import ItemCount from "./ItemCount";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify"

function ProductDetail({ product }) {
    console.log(product?.image)
    const { addToCart } = useContext(CartContext);
    return (
        <div className='flex gap-10 p-5'>
            <div className='w-1/2'>
                <img className='w-full h-[600px] object-cover bg-gray-200 ' src={product?.image} alt={product?.name} />
            </div>
            <div className='w-1/2 self-center flex flex-col gap-5'>
                <h2 className='text-5xl font-medium' >{product?.name}</h2>
                <h2 className='text-xl font-medium'>${Number(product.price).toLocaleString("es-AR")}</h2>
                <p className='text-gray-600'>{product?.description}</p>
                <ItemCount
                    stock={10}
                    onAdd={(quantity) => {
                        addToCart({
                            ...product,
                            quantity
                        })

                        toast.success(`${quantity} producto(s) agregado(s) al carrito`, { autoClose: 800 })
                    }}
                />
            </div>
        </div>

    );
}

export default ProductDetail;