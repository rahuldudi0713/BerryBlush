import React from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, HeartOff } from "lucide-react";
import { useCart } from "../../context/CartContext";

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  if (wishlist.length === 0) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background px-4">
      <HeartOff size={80} className="text-gray-200" />
      <h2 className="text-3xl font-bold text-gray-700">Your wishlist is empty</h2>
      <p className="text-gray-500 text-center">Save your favorite items here so you never lose them!</p>
      <Link to="/shop">
        <button className="bg-primary-dark text-white px-8 py-3 rounded-full font-semibold hover:bg-purple-800 transition-colors shadow-lg">
          Browse Products
        </button>
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-background py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-fancy text-primary-dark mb-8">My Wishlist ({wishlist.length})</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlist.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow hover:shadow-xl transition-all hover:scale-[1.02] border border-gray-100 overflow-hidden relative group">
              <button
                onClick={() => toggleWishlist(item)}
                className="absolute top-3 right-3 z-10 bg-white p-1.5 rounded-full shadow cursor-pointer transition-transform hover:scale-110"
              >
                <Heart size={15} className="fill-red-500 text-red-500" />
              </button>
              <Link to={`/product/${item.id}`}>
                <div className="aspect-square overflow-hidden bg-gray-50">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
              </Link>
              <div className="p-3">
                <Link to={`/product/${item.id}`}>
                  <h3 className="font-semibold text-gray-800 text-sm leading-tight truncate hover:text-primary-dark">{item.name}</h3>
                </Link>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold text-gray-900">₹{item.price}</span>
                  <span className="text-gray-400 line-through text-xs">₹{item.originalPrice}</span>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="mt-3 w-full py-2 bg-primary-dark text-white rounded-full text-sm font-semibold flex items-center justify-center gap-2 hover:bg-purple-800 transition-colors"
                >
                  <ShoppingCart size={14} /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
