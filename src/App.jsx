import { Routes, Route } from "react-router-dom";
import Navbar from "./assets/components/Navbar";
import TagLine from "./assets/components/TagLine";
import Footer from "./assets/components/Footer";
import Home from "./assets/pages/Home";
import CategoryPage from "./assets/pages/Category";
import AboutUs from "./assets/pages/AboutUs";
import ShopPage from "./assets/pages/Shop";
import GiftsAndCombos from "./assets/pages/GiftsAndCombos";
import ProductDetail from "./assets/pages/ProductDetail";
import Cart from "./assets/pages/Cart";
import Wishlist from "./assets/pages/Wishlist";
import Profile from "./assets/pages/Profile";
import Checkout from "./assets/pages/Checkout";

const App = () => {
  return (
    <>
      <TagLine />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/category/:category" element={<CategoryPage />} />
        <Route path="/gifts" element={<GiftsAndCombos />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
