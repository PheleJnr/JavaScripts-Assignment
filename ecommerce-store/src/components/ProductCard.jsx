import { Link } from 'react-router'

function ProductCard({product}) {

    return (
        <Link to={`/product/${product.id}`} className="product-card block">

            <img
                className="w-full aspect-square object-cover rounded-2xl"
                src={product.thumbnail}
                alt={product.title}
            />

            <h2 className="mt-3 text-base font-semibold">
                {product.title}
            </h2>

            <p className="mt-2 text-lg font-bold">
                ${product.price}
            </p>

        </Link>
    )
}

export default ProductCard