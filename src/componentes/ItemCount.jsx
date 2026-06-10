import { useState } from "react";

function ItemCount({ stock = 10, onAdd }) {
    const [count, setCount] = useState(1);

    const increment = () => {
        if (count < stock) {
            setCount(count + 1);
        }
    };

    const decrement = () => {
        if (count > 1) {
            setCount(count - 1);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
                <button
                    className="border px-3 py-1"
                    onClick={decrement}
                >
                    -
                </button>

                <span>{count}</span>

                <button
                    className="border px-3 py-1"
                    onClick={increment}
                >
                    +
                </button>
            </div>

            <button
                className="bg-black hover:bg-gray-800 transition text-white py-3"
                onClick={() => onAdd(count)}
            >
                Agregar al carrito
            </button>
        </div>
    );
}

export default ItemCount;