
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./page/Home";
import Products from "./page/Products";
import ProductDetails from "./page/ProductDetails";
import Cart from "./page/Cart";
import Footer from "./components/Footer";
import Login from "./page/Login";


function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
               <Route path="/products" element={<Products />} />
                     <Route path="/product/:id" element={<ProductDetails />} />
                       <Route path="/cart" element={<Cart />} />
                          <Route path="/login" element={<Login />} />

      </Routes>
      <Footer/>
    </>
  );
}

export default App;
