import {useSelector, useDispatch} from 'react-redux'
import {Trash2, Minus, Plus} from 'lucide-react'
import {removeFromCart, increaseQuantity, decreaseQuantity} from '../features/cart/cartSlice'

function Cart() {
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    const discount = subtotal * 0.2
    const deliveryFee = 15
    const total = subtotal - discount + deliveryFee

    return (
        <div className="mx-auto max-w-7xl px-4 py-6">
            <h1 className="font-heading text-[32px] font-bold md:text-[40px]">YOUR CART</h1>

            {items.length === 0 && <p className="mt-4 text-black/60">Your cart is empty.</p>}

            <div className="lg:grid lg:grid-cols-[3fr_2fr] lg:items-start lg:gap-5">
                <div>
                    {items.map((item) => (
                        <div key={item.id} className="mt-4 flex gap-4 rounded-2xl border border-gray-200 p-4">
                            <img src={item.thumbnail} alt={item.title}
                                 className="size-24 rounded-lg bg-[#F0EEED] object-contain"/>

                            <div className="flex flex-1 flex-col justify-between">
                                <div className="flex justify-between gap-2">
                                    <h2 className="font-sans font-bold">{item.title}</h2>
                                    <button type="button" aria-label="Remove item"
                                            onClick={() => dispatch(removeFromCart(item.id))} className="text-red-500">
                                        <Trash2 size={20}/>
                                    </button>
                                </div>

                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold">${item.price}</span>
                                    <div className="flex items-center gap-4 rounded-full bg-[#F0F0F0] px-4 py-2">
                                        <button type="button" aria-label="Decrease quantity"
                                                onClick={() => dispatch(decreaseQuantity(item.id))}>
                                            <Minus size={16}/>
                                        </button>
                                        <span>{item.quantity}</span>
                                        <button type="button" aria-label="Increase quantity"
                                                onClick={() => dispatch(increaseQuantity(item.id))}>
                                            <Plus size={16}/>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {items.length > 0 && (
                    <div className="mt-4 rounded-2xl border border-gray-200 p-5">
                        <h2 className="font-sans text-xl font-bold">Order Summary</h2>

                        <div className="mt-4 flex justify-between">
                            <span className="text-black/60">Subtotal</span>
                            <span className="font-bold">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="mt-3 flex justify-between">
                            <span className="text-black/60">Discount (-20%)</span>
                            <span className="font-bold text-red-500">-${discount.toFixed(2)}</span>
                        </div>
                        <div className="mt-3 flex justify-between border-b border-gray-200 pb-4">
                            <span className="text-black/60">Delivery Fee</span>
                            <span className="font-bold">${deliveryFee}</span>
                        </div>
                        <div className="mt-4 flex justify-between text-xl">
                            <span>Total</span>
                            <span className="font-bold">${total.toFixed(2)}</span>
                        </div>

                        <button type="button" className="mt-5 w-full rounded-full bg-black py-4 font-medium text-white">
                            Go to Checkout
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Cart