import { useState } from 'react'

function AnnouncementBar() {

    const [isVisible, setIsVisible] = useState(true)

    if (!isVisible) {
        return null
    }

    return (
        <div className="bg-black text-white text-center py-3 px-10 text-xs md:text-sm relative">

            Sign up and get 20% off your first order.{' '}
            <a href="#" className="underline font-semibold hover:text-gray-300 transition-colors">
                Sign up now
            </a>

            <button
                type="button"
                onClick={() => setIsVisible(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-lg hover:text-gray-400 transition-colors"
            >
                ×
            </button>

        </div>
    )
}

export default AnnouncementBar