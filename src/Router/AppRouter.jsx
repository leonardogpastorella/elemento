import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "../componentes/Navbar.jsx";
import ProductsContainer from "../componentes/ProductsContainer.jsx";
import SideBar from "../componentes/SideBar.jsx";
import ProductDetailContainer from "../componentes/ProductDetailContainer.jsx";
import CartProvider from "../providers/CartProvider"
import Cart from "../componentes/Cart.jsx";
import Checkout from "../componentes/Checkout.jsx";

function AppRouter() {
    return (
        <CartProvider>
            <BrowserRouter>
                <div>

                    <Navbar />
                    <div className='flex px-10'>
                        <SideBar />
                        <Routes>
                            <Route path="/" element={<ProductsContainer />} />
                            <Route path="/product/:id" element={<ProductDetailContainer />} />
                            <Route path="/category/:categoryName" element={<ProductsContainer />} />
                            <Route path="/cart" element={<Cart />} />
                            <Route path="/checkout" element={<Checkout />} />
                            <Route path="/*" element={<div>Not Found</div>} />
                        </Routes>
                    </div>
                </div>
            </BrowserRouter>
        </CartProvider>
    )
}
export default AppRouter