import { useState, useEffect } from "react";
import { useParams } from "react-router";
import ProductDetail from "./ProductDetail";
import { getDetail } from "../firebase/db";

function ProductDetailContainer() {
    const [product, setProduct] = useState()
    const [loading, setLoading] = useState(true)
    const { id } = useParams()

    useEffect(() => {
        setLoading(true)
        getDetail(id)
            .then(prod => {
                setProduct(prod)
                setLoading(false)
            })
    }, [id])
    if (loading) {
        return <h2 className="p-5">Cargando producto...</h2>
    }
    return (
        <ProductDetail product={product} />
    );
}

export default ProductDetailContainer;