import { useState, useEffect } from 'react'

function FetchProducts({ children, url, property }) {
    const [products, setProducts] = useState([]);

    useEffect(
        () => {
            fetch(url)
                .then(res => res.json())
                .then(data => setProducts(data[property]));
        }, [url, property])
    return (
        children(products)
    )
}
export default FetchProducts