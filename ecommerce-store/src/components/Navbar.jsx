import {useState} from 'react'
import {ShoppingCart, CircleUserRound, Menu, Search} from 'lucide-react'
import {Link} from 'react-router'
import {useSelector} from 'react-redux'


function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const cartItems = useSelector((state) => state.cart.items)
    const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

    return (
        <nav
            className="relative flex items-center justify-between max-w-7xl mx-auto px-4 py-4 border-b border-gray-200 gap-4 lg:gap-10">

            <div className="flex items-center gap-3">
                <button
                    type="button"
                    aria-label="Toggle menu"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="lg:hidden"
                >
                    <Menu size={24}/>
                </button>

                <Link to="/" className="text-3xl font-black tracking-tight">
                    SHOP.CO
                </Link>
            </div>

            <ul className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-10 flex-col gap-4 border-b border-gray-200 bg-white p-4 text-sm font-medium lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:p-0`}>

                <li>
                    <a href="#" className="hover:text-gray-500 transition-colors">
                        Shop
                    </a>
                </li>

                <li>
                    <a href="#" className="hover:text-gray-500 transition-colors">
                        On Sale
                    </a>
                </li>

                <li>
                    <a href="#" className="hover:text-gray-500 transition-colors">
                        New Arrivals
                    </a>
                </li>

                <li>
                    <a href="#" className="hover:text-gray-500 transition-colors">
                        Brands
                    </a>
                </li>

            </ul>

            <div className="hidden flex-1 items-center gap-3 rounded-full bg-gray-100 px-4 py-3 md:flex">
                <Search size={20} className="text-gray-400"/>
                <input
                    type="text"
                    placeholder="Search for products..."
                    className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500"
                />
            </div>

            <div className="flex items-center gap-4">

                <button type="button" aria-label="Search" className="md:hidden">
                    <Search size={24}/>
                </button>

                <Link to="/cart" aria-label="Cart" className="relative">
                    <ShoppingCart size={24}/>
                    {cartCount > 0 && (
                        <span className="absolute -right-2 -top-2 rounded-full bg-black px-1.5 text-xs text-white">
                            {cartCount}
                        </span>
                    )}
                </Link>

                <a href="#" className="text-xl hover:scale-110 transition-transform">
                    <CircleUserRound size={24}/>
                </a>

            </div>

        </nav>
    )
}

export default Navbar