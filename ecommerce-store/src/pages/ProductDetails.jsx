import {useParams} from 'react-router'
import {useGetProductByIdQuery} from '../apis/productsApi'
import {useState} from 'react'
import {useDispatch} from 'react-redux'
import {Minus, Plus} from 'lucide-react'
import {addToCart} from '../features/cart/cartSlice'

function ProductDetails() {
    const {id} = useParams()
    const [quantity, setQuantity] = useState(1)
    const dispatch = useDispatch()
    const {data: product, isLoading, error} = useGetProductByIdQuery(id)

    if (isLoading) return <p className="p-10">Loading product...</p>
    if (error) return <p className="p-10">Could not load this product.</p>

    const oldPrice = product.price / (1 - product.discountPercentage / 100)

    return (
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-2 md:gap-10">
            <img
                src={product.images[0]}
                alt={product.title}
                className="aspect-square w-full rounded-2xl bg-[#F0EEED] object-contain"
            />

            <div>
                <h1 className="font-heading text-2xl font-bold uppercase md:text-[40px] md:leading-tight">
                    {product.title}
                </h1>

                <p className="mt-3 text-sm">
                    <span className="text-yellow-400">★</span> {product.rating}/5
                </p>

                <div className="mt-3 flex items-center gap-3">
                    <span className="text-2xl font-bold md:text-[32px]">${product.price}</span>
                    <span className="text-2xl font-bold text-black/30 line-through md:text-[32px]">
                    ${oldPrice.toFixed(2)}
                </span>
                    <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-500">
                    -{Math.round(product.discountPercentage)}%
                </span>
                </div>

                <p className="mt-5 border-b border-gray-200 pb-6 text-black/60">
                    {product.description}
                </p>

                <div className="mt-6 flex gap-3">
                    <div className="flex items-center gap-5 rounded-full bg-[#F0F0F0] px-5">
                        <button type="button" aria-label="Decrease quantity"
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                            <Minus size={18}/>
                        </button>
                        <span>{quantity}</span>
                        <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>
                            <Plus size={18}/>
                        </button>
                    </div>

                    <button
                        type="button"
                        onClick={() => dispatch(addToCart({...product, quantity}))}
                        className="flex-1 rounded-full bg-black py-4 font-medium text-white hover:bg-gray-800"
                    >
                        Add to Cart
                    </button>
                </div>

            </div>
        </div>
    )
}

export default ProductDetails