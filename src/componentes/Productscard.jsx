import { useNavigate } from "react-router"

function ProductsCard( {name, price, category, image, id} ) {
    const navigate = useNavigate()
    return (
        <div 
        className='flex flex-col gap-3 cursor-pointer'
        onClick={() => navigate(`/product/${id}`)}>
            <img src={image} alt={name} className='bg-gray-200 w-full h-80 object-cover' />
            <p className='text-gray-600'>{category}</p>
            <p className='font-medium'>{name}</p>
            <p className='font-medium'>${Number(price).toLocaleString("es-AR")}</p>         
        </div>  
    )
}

export default ProductsCard