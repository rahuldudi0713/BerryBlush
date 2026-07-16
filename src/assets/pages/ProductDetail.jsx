import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Heart, ShoppingCart, ChevronRight, Star, Package, Truck, RotateCcw, Share2 } from "lucide-react";
import products from "../../data/products";
import { useCart } from "../../context/CartContext";
import TrendingCard from "../components/HomePageTrendingSection/TrendingCard";
import trending from "../../data/trending";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(null);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState("desc");

  if (!product) return (
    <div className="min-h-screen flex flex-col items-center justify-center text-gray-500 gap-4">
      <p className="text-5xl">🔍</p>
      <p className="text-2xl font-semibold">Product not found</p>
      <Link to="/shop" className="text-primary-dark font-semibold underline">Back to Shop</Link>
    </div>
  );

  const images = [product.image, product.hoverImage];
  const currentImage = activeImg ?? product.image;
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-2 text-sm text-gray-500">
        <Link to="/" className="hover:text-primary-dark">Home</Link>
        <ChevronRight size={14} />
        <Link to="/shop" className="hover:text-primary-dark">Shop</Link>
        <ChevronRight size={14} />
        <Link to={`/category/${product.category}`} className="hover:text-primary-dark capitalize">{product.category}</Link>
        <ChevronRight size={14} />
        <span className="text-gray-800 font-medium truncate">{product.name}</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

          {/* Images */}
          <div className="flex gap-4">
            <div className="flex flex-col gap-3">
              {images.map((img, i) => (
                <button key={i}
                  onClick={() => setActiveImg(img)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-colors ${currentImage === img ? "border-primary-dark" : "border-gray-200"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="flex-1 rounded-2xl overflow-hidden bg-gray-50 aspect-square relative group">
              {product.isBestSeller && (
                <span className="absolute top-4 left-4 z-10 bg-gradient-to-r from-orange-500 to-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">BEST SELLER</span>
              )}
              <img src={currentImage} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between mb-2">
              <div>
                <span className="text-xs font-semibold text-pink-500 uppercase tracking-wider capitalize">{product.category}</span>
                <h1 className="text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleWishlist(product)} className="p-2 rounded-full border border-gray-200 hover:border-red-400 transition-colors">
                  <Heart size={20} className={isWishlisted(product.id) ? "fill-red-500 text-red-500" : "text-gray-400"} />
                </button>
                <button className="p-2 rounded-full border border-gray-200 hover:border-primary-dark transition-colors">
                  <Share2 size={20} className="text-gray-400" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.round(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                ))}
              </div>
              <span className="text-sm text-gray-600">{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-bold text-gray-900">₹{product.price}</span>
              <span className="text-gray-400 line-through text-xl">₹{product.originalPrice}</span>
              <span className="bg-green-100 text-green-700 text-sm font-bold px-2 py-1 rounded-lg">{discount}% OFF</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-sm font-semibold text-gray-700">Quantity:</span>
              <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-2 hover:bg-gray-100 text-lg font-bold">−</button>
                <span className="px-4 py-2 font-semibold text-gray-800">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="px-4 py-2 hover:bg-gray-100 text-lg font-bold">+</button>
              </div>
            </div>

            <div className="flex gap-3 mb-8">
              <button
                onClick={handleAdd}
                className={`flex-1 py-3.5 rounded-full font-semibold flex items-center justify-center gap-2 text-base transition-all shadow-md ${added ? "bg-green-500 text-white" : "bg-primary-dark text-white hover:bg-purple-800 hover:shadow-purple-200"}`}
              >
                <ShoppingCart size={18} />{added ? "Added to Cart!" : "Add to Cart"}
              </button>
              <button className="flex-1 py-3.5 rounded-full font-semibold border-2 border-primary-dark text-primary-dark hover:bg-primary-light transition-colors text-base">
                Buy Now
              </button>
            </div>

            {/* Service badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, text: "Free Shipping above ₹299" },
                { icon: RotateCcw, text: "7 Day Returns" },
                { icon: Package, text: "Secure Packaging" },
              ].map(({ icon: Icon, text }, i) => (
                <div key={i} className="flex flex-col items-center text-center gap-1 p-3 bg-primary-light rounded-xl">
                  <Icon size={20} className="text-primary-dark" />
                  <p className="text-xs text-gray-600 font-medium">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 mb-12">
          <div className="flex border-b border-gray-100">
            {["desc", "reviews"].map(t => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-6 py-4 font-semibold text-sm capitalize transition-colors border-b-2 -mb-px ${tab === t ? "border-primary-dark text-primary-dark" : "border-transparent text-gray-500 hover:text-gray-700"}`}
              >
                {t === "desc" ? "Description" : "Reviews"}
              </button>
            ))}
          </div>
          <div className="p-6">
            {tab === "desc" ? (
              <p className="text-gray-600 leading-relaxed">{product.description} This accessory is crafted with premium materials and designed to complement both traditional and modern outfits. Perfect as a gift or for personal use.</p>
            ) : (
              <div className="space-y-4">
                {[
                  { name: "Priya S.", rating: 5, text: "Absolutely love this! Quality is great and delivery was fast.", date: "2 days ago" },
                  { name: "Riya M.", rating: 4, text: "Beautiful product, exactly as shown. Great value for money.", date: "1 week ago" },
                  { name: "Anjali K.", rating: 5, text: "Perfect gift for my sister! She was thrilled. Will order again.", date: "2 weeks ago" },
                ].map((r, i) => (
                  <div key={i} className="border-b border-gray-100 last:border-0 pb-4 last:pb-0">
                    <div className="flex justify-between items-start mb-1">
                      <div>
                        <p className="font-semibold text-gray-800">{r.name}</p>
                        <div className="flex mt-0.5">
                          {[...Array(5)].map((_, j) => <Star key={j} size={12} className={j < r.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />)}
                        </div>
                      </div>
                      <span className="text-xs text-gray-400">{r.date}</span>
                    </div>
                    <p className="text-sm text-gray-600">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="text-3xl font-fancy text-primary-dark mb-6">You may also like</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {related.map(p => (
                <div key={p.id} className="bg-white rounded-2xl shadow hover:shadow-xl transition-all hover:scale-[1.02] border border-gray-100 overflow-hidden">
                  <Link to={`/product/${p.id}`}>
                    <div className="aspect-square overflow-hidden bg-gray-50">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-400" />
                    </div>
                  </Link>
                  <div className="p-3">
                    <p className="font-semibold text-sm text-gray-800 truncate">{p.name}</p>
                    <p className="text-primary-dark font-bold mt-1">₹{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
