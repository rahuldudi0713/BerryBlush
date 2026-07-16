import { useParams, Link } from "react-router-dom";
import { useState, useMemo } from "react";
import { Heart, ShoppingCart, ChevronRight } from "lucide-react";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";

const CategoryPage = () => {
  const { category } = useParams();
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [addedIds, setAddedIds] = useState({});
  const [sort, setSort] = useState("popular");

  const categoryProducts = useMemo(() => {
    let list = products.filter(p => p.category === category);
    if (sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [category, sort]);

  const handleAdd = (product) => {
    addToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [product.id]: false })), 1500);
  };

  const categoryName = category?.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary-dark py-10 px-8 text-center">
        <div className="flex justify-center items-center gap-2 text-beige/60 text-sm mb-2">
          <Link to="/shop" className="hover:text-beige">Shop</Link>
          <ChevronRight size={14} />
          <span className="text-beige">{categoryName}</span>
        </div>
        <h1 className="text-5xl font-fancy text-beige">{categoryName}</h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-500 text-sm">{categoryProducts.length} products</p>
          <select value={sort} onChange={e => setSort(e.target.value)}
            className="border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-700 focus:outline-none focus:border-primary-dark">
            <option value="popular">Most Popular</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>

        {categoryProducts.length === 0 ? (
          <div className="text-center py-24 text-gray-400">
            <p className="text-5xl mb-4">🛍️</p>
            <p className="text-xl font-semibold">No products in {categoryName} yet</p>
            <Link to="/shop"><button className="mt-6 bg-primary-dark text-white px-8 py-3 rounded-full font-semibold">Browse All Products</button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {categoryProducts.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group border border-gray-100 overflow-hidden relative">
                {product.isBestSeller && <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">BEST SELLER</span>}
                <button onClick={() => toggleWishlist(product)} className="absolute top-3 right-3 z-10 bg-white p-1.5 rounded-full shadow cursor-pointer hover:scale-110 transition-transform">
                  <Heart size={15} className={isWishlisted(product.id) ? "fill-red-500 text-red-500" : "text-gray-300"} />
                </button>
                <Link to={`/product/${product.id}`}>
                  <div className="aspect-square overflow-hidden bg-gray-50">
                    <img src={product.image} alt={product.name}
                      onMouseEnter={e => e.target.src = product.hoverImage}
                      onMouseLeave={e => e.target.src = product.image}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </Link>
                <div className="p-3">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight truncate hover:text-primary-dark">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-gray-500 text-xs">{product.rating}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-gray-900">₹{product.price}</span>
                    <span className="text-gray-400 line-through text-xs">₹{product.originalPrice}</span>
                  </div>
                  <button onClick={() => handleAdd(product)}
                    className={`mt-3 w-full py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${addedIds[product.id] ? "bg-green-500 text-white" : "bg-primary-dark text-white hover:bg-purple-800"}`}>
                    <ShoppingCart size={14} /> {addedIds[product.id] ? "Added!" : "Add to Cart"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;
