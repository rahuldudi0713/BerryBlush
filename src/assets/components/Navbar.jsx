import React from "react";
import { Link } from "react-router-dom";
import { UserRound, ShoppingBasket, HeartHandshake } from "lucide-react";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const { cartCount, wishlist } = useCart();

  return (
    <nav className="bg-primary-dark font-poppins flex justify-between items-center px-8 py-3 font-semibold text-xl z-50 shadow-[0_8px_15px_rgba(0,0,0,0.35)] sticky top-0">
      {/* Logo */}
      <div>
        <Link to="/">
          <h2 className="transition-transform duration-300 hover:scale-110 active:translate-y-px font-fancy text-4xl bg-linear-to-r from-logo-mid via-logo-start to-logo-mid bg-clip-text text-transparent">
            Berry Blush
          </h2>
        </Link>
      </div>

      {/* Menu */}
      <ul className="flex gap-10">
        <li className="transition-transform duration-300 hover:scale-110 active:translate-y-px font-light text-beige">
          <Link to="/shop">Shop</Link>
        </li>
        <li className="transition-transform duration-300 hover:scale-110 font-light active:translate-y-px text-beige">
          <Link to="/gifts">Gift & Combo</Link>
        </li>
        <li className="transition-transform duration-300 hover:scale-110 font-light active:translate-y-px text-beige">
          <Link to="/about">About Us</Link>
        </li>
      </ul>

      {/* Icons */}
      <div className="flex gap-6 items-center">
        <Link title="Profile" to="/profile" className="transition-transform duration-300 hover:scale-110 text-beige">
          <UserRound />
        </Link>
        <Link title="Cart" to="/cart" className="transition-transform duration-300 hover:scale-110 text-beige relative">
          <ShoppingBasket />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount > 9 ? "9+" : cartCount}
            </span>
          )}
        </Link>
        <Link title="WishList" to="/wishlist" className="transition-transform duration-300 hover:scale-110 text-beige relative">
          <HeartHandshake />
          {wishlist.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {wishlist.length > 9 ? "9+" : wishlist.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
