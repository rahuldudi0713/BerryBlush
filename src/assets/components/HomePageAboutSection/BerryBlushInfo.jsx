import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

const BerryBlushInfo = () => {
  const images = [
    "https://i.pinimg.com/736x/cf/e1/c3/cfe1c35a5ffb379c525e5a1249fd2b49.jpg",
    "https://i.pinimg.com/1200x/ec/a8/c2/eca8c2b89457f39d917bc885be888742.jpg",
    "https://ricidress.com/cdn/shop/files/dadafc1a0cce1152a300e7d5920b7075_900x.jpg?v=1744365123",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    // WIDTH INCREASED to max-w-[1536px], HEIGHT REDUCED by dropping py-16 down to py-8
    <section className="w-full max-w-[1536px]  px-4 sm:px-6 lg:px-12 py-10">
      
      <div className="flex flex-col-reverse md:flex-row items-center w-full bg-primary-light shadow-xl rounded-3xl gap-15 overflow-hidden border border-pink-200">
        
        {/* Left Side: Information */}
        {/* Reduced inner padding (p-8/p-10) to compress the overall height of the text block */}
        <div className="w-full md:w-1/2 p-6 md:p-8 lg:p-10 flex flex-col justify-center">
          <span className="text-pink-500 font-semibold tracking-wider uppercase text-sm mb-2">
            Our Story
          </span>
          
          {/* Kept py-2 and leading-normal so the font still doesn't get chopped off! */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-fancy font-bold bg-linear-to-r from-purple-600 via-pink-500 to-accent-gold bg-clip-text text-transparent mb-3 w-fit drop-shadow-sm py-2 leading-normal">
            Berry Blush
          </h2>
          
          <p className="text-gray-700 leading-relaxed text-base lg:text-lg mb-6 font-medium">
            Welcome to Berry Blush, your ultimate destination for all things sparkle and style. We believe that accessories are the finishing touch to every personality, and everyone deserves to own their favorites without checking the price tag twice. 
            <br /><br />
            From the perfect pair of everyday earrings to the crunchiest scrunchies and elegant anklets, we curate a wide range of "girlish" essentials designed for your daily adventures. At Berry Blush, our goal is simple: <span className="font-bold text-purple-700">High-end trends, everyday prices.</span>
          </p>
          
          <Link to="/Category" className="w-fit">
            <button className="px-6 py-3 bg-linear-to-r from-purple-600 to-pink-500 text-white text-base md:text-lg font-semibold rounded-full shadow-lg hover:shadow-pink-500/50 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
              Explore Collection ✨
            </button>
          </Link>
        </div>

        {/* Right Side: Animated Square Image Box */}
        {/* Reduced the min-height container significantly to stop it from stretching down */}
        <div className="w-full md:w-1/2 p-6 md:p-8 bg-pink-50/50 flex justify-center items-center relative min-h-[350px] md:min-h-[400px]">
          
          {/* Shrunk the image section's height down to 380px on desktop, while keeping it nicely wide */}
          <div className="absolute w-64 h-64 md:w-80 md:h-[320px] lg:w-[420px] lg:h-[380px] bg-purple-200 rounded-3xl rotate-6 opacity-60 blur-[2px]"></div>
          <div className="absolute w-64 h-64 md:w-80 md:h-[320px] lg:w-[420px] lg:h-[380px] bg-pink-200 rounded-3xl -rotate-3 opacity-60 blur-[2px]"></div>
          
          <div className="relative w-64 h-64 md:w-80 md:h-[320px] lg:w-[420px] lg:h-[380px] rounded-2xl overflow-hidden shadow-2xl z-10 border-4 border-white">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Berry Blush slide ${index}`}
                className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-in-out ${
                  index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-110"
                }`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default BerryBlushInfo;