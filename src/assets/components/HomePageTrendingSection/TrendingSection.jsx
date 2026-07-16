import React, { useRef } from "react";
import TrendingCard from "./TrendingCard";
import trending from "../../../data/trending";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TrendingSection = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      // Reduced scroll amount slightly since the cards are now smaller
      const scrollAmount = 300; 
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <div className="w-full py-12 relative group bg-white">
      {/* Added max-w-7xl and mx-auto container here to perfectly align 
        this section's vertical edges with your other website sections 
      */}
      <div className="max-w-7xl mx-auto relative">
        
        {/* --- Section Header --- */}
        {/* Changed px-10 to standard responsive padding */}
        <div className="flex justify-between items-center px-4 sm:px-6 lg:px-8 mb-6">
          <h2 className="text-4xl md:text-5xl text-primary-dark font-bold font-fancy">
            Trending Now
          </h2>
          <Link to="/category/trending">
            <button className="bg-purple-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-purple-700 transition-colors shadow-md text-sm md:text-base">
              View All
            </button>
          </Link>
        </div>

        {/* --- Navigation Buttons --- */}
        {/* Adjusted left/right positioning to align with the new padding */}
        <button 
          onClick={() => scroll("left")}
          className="absolute left-4 sm:left-6 lg:left-8 top-[55%] -translate-y-1/2 z-20 bg-purple-600 text-white p-2 md:p-3 rounded-full shadow-xl border border-gray-100 hover:bg-accent-gold transition-all opacity-0 group-hover:opacity-70"
        >
          <ChevronLeft size={24} />
        </button>

        <button 
          onClick={() => scroll("right")}
          className="absolute right-4 sm:right-6 lg:right-8 top-[55%] -translate-y-1/2 z-20 bg-purple-600 text-white p-2 md:p-3 rounded-full shadow-xl border border-gray-100 hover:bg-accent-gold transition-all opacity-0 group-hover:opacity-70"
        >
          <ChevronRight size={24} />
        </button> 

        {/* --- Scrollable Container --- */}
        {/* Matched padding to the header and reduced the gap between cards */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto px-4 sm:px-6 lg:px-8 pb-10 pt-4 gap-6 scrollbar-hide no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {trending.map((item, index) => (
            /* Wrapped the card in a div with fixed width (w-64 on mobile, w-72 on desktop) 
              and shrink-0 to force the cards to be smaller without editing TrendingCard.jsx 
            */
            <div key={item.id} className="w-64 md:w-72 shrink-0">
              <TrendingCard
                {...item}
                // Show Best Seller on first 2 items as an example
                isBestSeller={index < 2} 
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default TrendingSection;