import { useGetProductsQuery } from '../apis/productsApi'
import ProductCard from '../components/ProductCard'
import {useState, useEffect} from 'react'

function Home() {

    const { data, isLoading, error } = useGetProductsQuery()
    const [showAll, setShowAll] = useState(false)

    if (isLoading) {
        return <p>Loading products...</p>
    }

    if (error) {
        return <p>Something went wrong while fetching products.</p>
    }

    return (
        <div>
            <h1>Our Products</h1>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {data.products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </div>
    )
}

export default Home