import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import AnnouncementBar from './components/AnnouncementBar'
import Hero from './components/Hero'
import BrandStrip from './components/BrandStrip'
import {Routes, Route} from 'react-router'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'

function App() {
    return (
        <div>
            <AnnouncementBar/>
            <Navbar/>
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Hero/>
                            <BrandStrip/>
                            <Home/>
                        </>
                    }
                />
                <Route path="/product/:id" element={<ProductDetails/>}/>
                <Route path="/cart" element={<Cart/>}/>
            </Routes>
        </div>
    )
}

export default App