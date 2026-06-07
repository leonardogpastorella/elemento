
function ProductsLayout ( { children } ) {
    return (
        <main  className='p-3 grid grid-cols-1 lg:grid-cols-4 gap-8'>
            {children}
        </main>
    )
}
export default ProductsLayout