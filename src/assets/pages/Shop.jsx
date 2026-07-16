import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, SlidersHorizontal, X, ChevronDown } from "lucide-react";
import products from "../../data/products";
import categories from "../../data/categories";
import { useCart } from "../../context/CartContext";

const SORT_OPTIONS = [
  { value: "popular", label: "Most Popular" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

const ShopPage = () => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("popular");
  const [priceRange, setPriceRange] = useState([0, 2000]);
  const [showFilters, setShowFilters] = useState(false);
  const [addedIds, setAddedIds] = useState({});

  const categoryOptions = [
    { id: "all", name: "All Products" },
    ...categories,
  ];

  const filtered = useMemo(() => {
    let list = selectedCategory === "all"
      ? products
      : products.filter(p => p.category === selectedCategory);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (sortBy === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
    else if (sortBy === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    else list = [...list].sort((a, b) => b.reviews - a.reviews);
    return list;
  }, [selectedCategory, sortBy, priceRange]);

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedIds(prev => ({ ...prev, [product.id]: false })), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary-dark py-12 px-8 text-center">
        <h1 className="text-5xl font-fancy text-beige mb-2">Our Shop</h1>
        <p className="text-beige/70 text-sm">Handpicked accessories for every style & occasion</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <p className="text-gray-500 text-sm">{filtered.length} products found</p>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 border border-primary-dark text-primary-dark px-4 py-2 rounded-full text-sm font-semibold hover:bg-primary-dark hover:text-white transition-colors"
            >
              <SlidersHorizontal size={16} /> Filters
            </button>
            <div className="relative">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="appearance-none border border-gray-200 rounded-full px-4 py-2 text-sm font-medium text-gray-700 pr-8 focus:outline-none focus:border-primary-dark"
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800">Filters</h3>
              <button onClick={() => setShowFilters(false)}><X size={18} /></button>
            </div>
            <div className="flex flex-col md:flex-row gap-8">
              {/* Category */}
              <div className="flex-1">
                <p className="font-semibold text-sm text-gray-600 mb-3">Category</p>
                <div className="flex flex-wrap gap-2">
                  {categoryOptions.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors ${selectedCategory === cat.id ? "bg-primary-dark text-white border-primary-dark" : "border-gray-200 text-gray-700 hover:border-primary-dark"}`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>
              {/* Price */}
              <div className="w-full md:w-64">
                <p className="font-semibold text-sm text-gray-600 mb-3">Price Range: ₹{priceRange[0]} – ₹{priceRange[1]}</p>
                <input
                  type="range" min={0} max={2000} step={50} value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-purple-600"
                />
              </div>
            </div>
          </div>
        )}

        {/* Category Quick Filter */}
        <div className="flex gap-3 overflow-x-auto pb-3 scrollbar-hide mb-6">
          {categoryOptions.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 px-5 py-2 rounded-full text-sm font-semibold border transition-colors ${selectedCategory === cat.id ? "bg-primary-dark text-white border-primary-dark" : "border-gray-200 text-gray-700 hover:border-primary-dark"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-semibold">No products found</p>
            <p className="text-sm mt-2">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map(product => (
              <div key={product.id} className="bg-white rounded-2xl shadow hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group border border-gray-100 overflow-hidden relative">
                {product.isBestSeller && (
                  <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-full">BEST SELLER</span>
                )}
                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-3 right-3 z-10 bg-white p-1.5 rounded-full shadow cursor-pointer transition-transform hover:scale-110"
                >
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
                    <h3 className="font-semibold text-gray-800 text-sm leading-tight truncate hover:text-primary-dark transition-colors">{product.name}</h3>
                  </Link>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-yellow-400 text-xs">★</span>
                    <span className="text-gray-500 text-xs">{product.rating} ({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="font-bold text-gray-900">₹{product.price}</span>
                    <span className="text-gray-400 line-through text-xs">₹{product.originalPrice}</span>
                    <span className="text-green-600 text-xs font-semibold">{Math.round((1 - product.price / product.originalPrice) * 100)}% off</span>
                  </div>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className={`mt-3 w-full py-2 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${addedIds[product.id] ? "bg-green-500 text-white" : "bg-primary-dark text-white hover:bg-purple-800"}`}
                  >
                    <ShoppingCart size={14} />
                    {addedIds[product.id] ? "Added!" : "Add to Cart"}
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

export default ShopPage;
