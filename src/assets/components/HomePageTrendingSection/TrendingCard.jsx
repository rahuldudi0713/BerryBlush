import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, IndianRupee } from "lucide-react";

const TrendingCard = ({ image, hoverImage, title, description, rating, price, path, isBestSeller }) => {
  const [currentImage, setCurrentImage] = useState(image);
  const [isWishlisted, setIsWishlisted] = useState(false);

  return (
    <div className="bg-white rounded-3xl shadow-lg p-4 w-70 h-fit shrink-0 border border-gray-800 hover:shadow-2xl group relative transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
      
      {/* Best Seller Tag (Opposite Wishlist) */}
      {isBestSeller && (
        <div className="absolute top-4 left-4 z-10 bg-linear-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-full animate-bounce shadow-md">
          BEST SELLER
        </div>
      )}

      {/* Wishlist Heart Toggle */}
      <div 
        onClick={() => setIsWishlisted(!isWishlisted)}
        className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow-md cursor-pointer transition-transform hover:scale-110"
      >
        <Heart 
          size={18} 
          className={`transition-colors duration-300 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"}`} 
        />
      </div>

      <Link to={path}>
        <div 
          className="relative w-full aspect-square overflow-hidden rounded-2xl bg-gray-50 flex items-center justify-center"
          onMouseEnter={() => setCurrentImage(hoverImage)}
          onMouseLeave={() => setCurrentImage(image)}
        >
          <img
            src={currentImage}
            alt={title}
            className="w-full h-full object-cover "
          />
        </div>
      </Link>

      <div className="mt-3 text-left">
        <h3 className="font-bold text-lg text-gray-800 leading-tight truncate">{title}</h3>
        <p className="text-gray-500 mt-1 text-xs line-clamp-2 h-fit leading-relaxed">{description}</p>
        
        <div className="flex items-center gap-1 mt-1">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-gray-600 text-xs font-semibold">{rating}</span>
        </div>

        <div className="pt-1">
          <span className="text-xl font-bold text-gray-900">₹ {price}</span>
        </div>

        <div className="flex flex-col gap-2 pt-3">
          <button className="flex items-center justify-center gap-2 w-full py-2.5 bg-purple-700 text-white text-sm font-semibold rounded-full hover:bg-purple-800 transition-colors shadow-sm">
            <ShoppingCart size={16} /> Add to Cart
          </button>
          <Link 
            to={path} 
            className="w-full py-2 border-gray-200 border rounded-full text-center text-gray-600 text-sm font-semibold hover:border-purple-700 hover:text-purple-700 transition-colors"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TrendingCard;