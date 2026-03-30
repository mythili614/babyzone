import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";  // ✅ add
import Contact from "./pages/Contact";   // ✅ add
import Forum from "./pages/Forum";
import Parenting from "./pages/Parenting";
import { CartProvider } from "./context/CartContext";


import AllCategories from "./pages/AllCategories";
import BabyFashion from "./pages/BabyFashion";
import Toys from "./pages/Toys";
import Footwear from "./pages/Footwear";
import Moms from "./pages/Moms";
import Furniture from "./pages/Furniture";
import Rental from "./pages/Rental";
import Offers from "./pages/Offers";
import About from "./pages/About";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import ProductDetail from "./pages/ProductDetail";


function App(){
  return(
     <CartProvider>
    <Router>


 
  
          <Navbar/>

      <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/all" element={<AllCategories />} />
        <Route path="/baby" element={<BabyFashion/>}/>
        <Route path="/toys" element={<Toys/>}/>
        <Route path="/footwear" element={<Footwear/>}/>
        <Route path="/moms" element={<Moms/>}/>
        <Route path="/furniture" element={<Furniture/>}/>
        <Route path="/rental" element={<Rental/>}/>
        <Route path="/offers" element={<Offers/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact />} />
        <Route path="/forum" element={<Forum />} />
        <Route path="/parenting" element={<Parenting />} />
         <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/toys" element={<Toys />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        
      </Routes>

      <Footer/>  {/* ✅ add */} 

    </Router>
    </CartProvider>
  )
}

export default App;