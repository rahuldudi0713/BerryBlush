import React, { useState } from "react";
import { Heart, ShoppingCart, Gift, Star, ChevronDown, ChevronUp, Sparkles } from "lucide-react";
import giftCombos from "../../data/gifts";
import { useCart } from "../../context/CartContext";

const OCCASIONS = ["All", "Wedding", "Birthday", "Festival", "Friendship", "Daily", "Anniversary"];

const GiftCard = ({ combo }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useCart();
  const [hovered, setHovered] = useState(false);
  const [showItems, setShowItems] = useState(false);
  const [added, setAdded] = useState(false);
  const discount = Math.round((1 - combo.price / combo.originalPrice) * 100);

  const handleAdd = () => {
    addToCart({ ...combo, category: "gift" });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-pink-100 hover:shadow-2xl transition-all duration-400 hover:scale-[1.02] group relative flex flex-col">
      {/* Tag */}
      <span className="absolute top-4 left-4 z-10 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
        {combo.tag}
      </span>

      {/* Wishlist */}
      <button
        onClick={() => toggleWishlist(combo)}
        className="absolute top-4 right-4 z-10 bg-white p-2 rounded-full shadow cursor-pointer hover:scale-110 transition-transform"
      >
        <Heart size={16} className={isWishlisted(combo.id + 5000) ? "fill-red-500 text-red-500" : "text-gray-300"} />
      </button>

      {/* Image */}
      <div
        className="aspect-[4/3] overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={hovered ? combo.hoverImage : combo.image}
          alt={combo.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-all duration-600"
        />
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-1 mb-1">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className={i < Math.round(combo.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
          ))}
          <span className="text-xs text-gray-500 ml-1">{combo.rating} ({combo.reviews})</span>
        </div>

        <h3 className="font-bold text-lg text-gray-900 mb-2">{combo.name}</h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-3 line-clamp-2">{combo.description}</p>

        {/* Includes toggle */}
        <button
          onClick={() => setShowItems(!showItems)}
          className="flex items-center gap-1 text-purple-600 text-xs font-semibold mb-3 hover:text-purple-800 transition-colors"
        >
          <Gift size={14} /> What's inside? {showItems ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
        </button>
        {showItems && (
          <ul className="mb-3 bg-purple-50 rounded-xl p-3 space-y-1">
            {combo.includes.map((item, i) => (
              <li key={i} className="text-xs text-gray-700 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-pink-400 shrink-0" /> {item}
              </li>
            ))}
          </ul>
        )}

        {/* Price */}
        <div className="flex items-end gap-2 mt-auto mb-4">
          <span className="text-2xl font-bold text-gray-900">₹{combo.price}</span>
          <span className="text-gray-400 line-through text-sm">₹{combo.originalPrice}</span>
          <span className="text-green-600 text-sm font-bold">{discount}% off</span>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleAdd}
            className={`flex-1 py-2.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all ${added ? "bg-green-500 text-white" : "bg-primary-dark text-white hover:bg-purple-800"}`}
          >
            <ShoppingCart size={15} /> {added ? "Added!" : "Add to Cart"}
          </button>
          <button className="px-4 py-2.5 rounded-full text-sm font-semibold border border-primary-dark text-primary-dark hover:bg-primary-light transition-colors">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
};

const GiftsAndCombos = () => {
  const [selectedOccasion, setSelectedOccasion] = useState("All");
  const filtered = selectedOccasion === "All"
    ? giftCombos
    : giftCombos.filter(c => c.occasion === selectedOccasion);

  return (
    <div className="min-h-screen bg-background" id="gifts">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-purple-700 to-pink-600 py-20 px-8 text-center">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-8 left-12 text-8xl">🎁</div>
          <div className="absolute bottom-8 right-16 text-7xl">✨</div>
          <div className="absolute top-1/2 left-1/4 text-6xl">💝</div>
          <div className="absolute bottom-12 left-1/3 text-5xl">🌸</div>
        </div>
        <div className="relative z-10">
          <div className="flex justify-center items-center gap-3 mb-3">
            <Sparkles size={28} className="text-gold" />
            <span className="text-beige/80 font-semibold tracking-widest uppercase text-sm">Curated with Love</span>
            <Sparkles size={28} className="text-gold" />
          </div>
          <h1 className="text-5xl md:text-7xl font-fancy text-beige mb-4 drop-shadow-lg">Gift & Combos</h1>
          <p className="text-beige/80 max-w-xl mx-auto text-base md:text-lg leading-relaxed">
            Beautifully curated accessory bundles for every occasion. Save more, celebrate more.
          </p>
          <div className="flex justify-center gap-6 mt-6 text-beige/70 text-sm">
            <div className="flex items-center gap-1"><span>🎀</span> Premium Packaging</div>
            <div className="flex items-center gap-1"><span>✈️</span> Free Shipping on Combos</div>
            <div className="flex items-center gap-1"><span>💳</span> Secure Payment</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Occasion Filter */}
        <div className="flex gap-3 flex-wrap justify-center mb-10">
          {OCCASIONS.map(occ => (
            <button
              key={occ}
              onClick={() => setSelectedOccasion(occ)}
              className={`px-5 py-2 rounded-full text-sm font-semibold border transition-all ${selectedOccasion === occ ? "bg-primary-dark text-white border-primary-dark shadow-lg shadow-purple-200" : "border-gray-200 text-gray-700 hover:border-primary-dark hover:text-primary-dark"}`}
            >
              {occ}
            </button>
          ))}
        </div>

        {/* Saving Banner */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-200 rounded-2xl p-4 mb-8 flex items-center gap-4">
          <div className="text-3xl">💸</div>
          <div>
            <p className="font-bold text-gray-800">Save up to 40% with our Combo Deals!</p>
            <p className="text-sm text-gray-500">All combos include premium gift packaging at no extra cost.</p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(combo => <GiftCard key={combo.id} combo={combo} />)}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-3">🎁</p>
            <p className="text-lg font-semibold">No combos for this occasion yet</p>
          </div>
        )}

        {/* Custom Gift CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary-dark to-purple-700 rounded-3xl p-10 text-center text-white">
          <h2 className="text-4xl font-fancy mb-3">Want a Custom Gift Box?</h2>
          <p className="text-beige/80 mb-6 max-w-lg mx-auto">Tell us the occasion and budget, and our team will curate a personalized gift box just for you!</p>
          <a href="/about#contact">
            <button className="bg-white text-primary-dark font-bold px-8 py-3 rounded-full hover:bg-beige transition-colors shadow-lg">
              Contact Us for Custom Orders
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default GiftsAndCombos;
