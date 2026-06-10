import useFetch from '../custom-hooks/useFetch'
import { useNavigate } from 'react-router'
import { getCategories } from '../firebase/db'
import { useEffect, useState } from 'react'

function SideBar() {
    const [categories, setCategories] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        getCategories()
            .then(cats => setCategories(cats))
    }, [])

    return (
        <aside className='w-64 shrink-0 p-4 bg-gray-100'>
            <h3 className='uppercase font-medium mb-3'>Categorías</h3>

            {!categories ? (<h2>cargando categorias</h2>) : (
                <ul className='w-full'>
                    {categories.map(category => (
                        <li
                            className="w-full cursor-pointer hover:pl-4 transition-all duration-200 mb-3"
                            key={category}
                            onClick={() => navigate(`/category/${category}`)}
                        >
                            {category}
                        </li>
                    ))}
                </ul>
            )}

        </aside>)
}

export default SideBar