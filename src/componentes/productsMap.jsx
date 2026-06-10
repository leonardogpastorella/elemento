import ProductsCard from "./Productscard"

function ProductsMap({ products }) {
    return (

        <>{products.map(product => (
            <ProductsCard
                id={product.id}
                key={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                image={product.image} />
        ))} </>

    )
}

export default ProductsMap;