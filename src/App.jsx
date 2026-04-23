import { Route, Routes } from "react-router-dom";
import { CartProvider } from "./context/CartContext";

import Home from "./pages/Home"
import About from "./pages/About"
import Shop from "./pages/Shop"
import Deals from "./components/deals"
import Navbar from "./components/navbar"
import Arrivals from "./components/arrivals"
import ProductPage from "./pages/ProductPage"
import LoginPage from "./pages/LoginPage"
import Pages from "./components/pages"
import SignUpPage from "./pages/SignupPage"
import ForgetPassword from "./pages/ForgetPassword";
import ConfirmCode from "./pages/ConfirmCode";
import ResetPassword from "./pages/ResetPassword";
import PageNotFound from "./pages/PageNotFound"
import MiniCart from "./components/minicart";
import CartPage from "./pages/CartPage";
import Checkout from "./components/checkout";



const App = () => {
  return (
    <CartProvider>
    
      <Navbar/>

      <MiniCart />
      <Routes>
      <Route path="/" element={<Home />} />
      <Route  path="/About" element={<About />} />
      <Route  path="/Shop" element={<Shop />} />
      <Route path="/deals" element={<Deals/>}/>
      <Route path="/arrivals" element={<Arrivals/>}/>
      <Route path="/Product/:id" element={<ProductPage/>}/>
      <Route path="/LoginPage" element={<LoginPage/>}/>
      <Route path="/Pages" element={<Pages/>}/>
      <Route path="/SignUpPage" element={<SignUpPage/>}/>
      <Route path="/forget-password" element={<ForgetPassword />} />
      <Route path="/confirm-code" element={<ConfirmCode />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/CartPage" element={<CartPage/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route  path="*" element={<PageNotFound />} />
      
    </Routes>
    </CartProvider>
    
  )
}

export default App