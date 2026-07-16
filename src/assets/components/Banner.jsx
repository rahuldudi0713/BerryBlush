import { Venus, Mars } from 'lucide-react';

const Banner = () => {
  return (
    // Added overflow-hidden to prevent any accidental screen breaking
    <div className="relative w-full overflow-hidden">

      {/* Banner Image - Height slightly reduced and made responsive */}
      <img
        className="w-full h-400 md:h-120 object-cover object-center"
        src="src/assets/Photos/Banner/banner11.png"
        alt="Banner Image"
      />

      {/* Text & Button Overlay Container */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 sm:p-8 bg-black/5">
        
        {/* Cute & Trendy Text */}
        <p className="text-5xl -translate-y-20 sm:text-6xl md:text-8xl text-primary-dark font-fancy text-center tracking-wide drop-shadow-md [-webkit-text-stroke:1px_#000000] md:[-webkit-text-stroke:1px_#000000]">
          Cute & Trendy
        </p>

        {/* Accessories Text - Added a slight margin to offset it for style */}
        <p className="text-2xl -translate-y-18 translate-x-18 sm:text-3xl md:text-5xl font-semibold text-text-secondary font-fancy text-center mt-2 md:mt-4 md:ml-32 drop-shadow-sm">
          Accessories For Everyone
        </p>

        {/* Buttons Container */}
        <div className="flex flex-col sm:flex-row gap-4 translate-x-28 sm:gap-8 mt-8 md:mt-12">
          <a href="#" className="block">
            <button className="flex items-center justify-center gap- bg-btn-hover text-white font-poppins font-semibold text-lg md:text-xl rounded-md py-3 px-6 cursor-pointer shadow-lg shadow-black/30 hover:scale-105 transition-transform mr-5 duration-200 active:translate-y-0.5 w-full sm:w-auto">
              Shop For Her <Venus size={24} />
            </button>
          </a>

          <a href="#" className="block">
            <button className="flex items-center justify-center gap-2 bg-accent-gold text-white font-poppins font-semibold text-lg md:text-xl rounded-md py-3 px-6 cursor-pointer shadow-lg shadow-black/30 hover:scale-105 transition-transform duration-200 active:translate-y-0.5 w-full sm:w-auto">
              Shop For Him <Mars size={24} />
            </button>
          </a>
        </div>
        
      </div>
    </div>
  );
};

export default Banner;