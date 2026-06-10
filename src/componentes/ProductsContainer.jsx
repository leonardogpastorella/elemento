import ProductsLayout from './ProductsLayaout'
import ProductsMap from './productsMap';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { getProducts, getProductsByCategory } from '../firebase/db';


function ProductsContainer() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { categoryName } = useParams()

    useEffect(() => {
        setLoading(true)
        if (categoryName) {
            getProductsByCategory(categoryName)
                .then(prods => {
                    setProducts(prods)
                    setLoading(false)
                })
        } else {

            getProducts()
                .then(prods => {
                    setProducts(prods)
                    setLoading(false)
                })

        }

    }, [categoryName])

    if (loading) {
        return <h2 className="p-5">Cargando productos...</h2>
    }

    return (
        <ProductsLayout>
            <ProductsMap products={products} />
        </ProductsLayout>
    )
}
export default ProductsContainer 