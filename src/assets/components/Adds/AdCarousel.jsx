import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { useNavigate } from 'react-router-dom'; // <-- Added for page navigation

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

const AdCarousel = () => {
  const navigate = useNavigate(); // <-- Initialize navigation hook

  const ads = [
    {
      id: 2,
      image: "/src/assets/Photos/AddImages/add1.png",
      targetPath: "bracelets", 
      alt: "Trendy Bracelets Sale"
    },
    {
      id: 1,
      image: "/src/assets/Photos/AddImages/add2.png",
      targetPath: "necklaces", // Changed to represent URL paths instead of scroll IDs
      alt: "New Summer Collection"
    },
    {
      id: 3,
      image: "/src/assets/Photos/AddImages/add3.png",
      targetPath: "rings", 
      alt: "Luxury Rings Collection"
    },
    {
      id: 4,
      image: "/src/assets/Photos/AddImages/add4.png",
      targetPath: "rings", 
      alt: "Luxury Rings Collection"
    }
  ];

  // Replaced handleScroll with a navigation function
  const handleCategoryClick = (path) => {
    // This will route the user to /category/necklaces, /category/rings, etc.
    // Adjust this URL structure if your routes look different!
    navigate(`/category/${path}`); 
  };

  return (
    <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        modules={[Autoplay, Pagination]}
        className="overflow-hidden shadow-lg h-[400px] md:h-[440px] w-full"
      >
        {ads.map((ad) => (
          <SwiperSlide key={ad.id}>
            <button
              onClick={() => handleCategoryClick(ad.targetPath)}
              className="relative w-full h-full overflow-hidden group cursor-pointer focus:outline-none block"
            >
              <img
                src={ad.image}
                alt={ad.alt}
                className="w-full  h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* ALIGNMENT CHANGES HERE: Added flex-col, justify-end (bottom), items-end (right) */}
              <div className="absolute inset-0 flex flex-col justify-end items-end p-8 md:p-12 pointer-events-none">
                 {/* Made sure the inner container aligns items to the right */}
                 <div className="flex flex-col items-end text-right mb-6 md:mb-4">
                    <span className="bg-white/90 text-pink-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-3 inline-block shadow-sm">
                        Limited Offer
                    </span>
                    <p className="text-white font-medium underline underline-offset-4 drop-shadow-md">
                        Shop Now →
                    </p>
                 </div>
              </div>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>

      <style>{`
        .swiper-pagination-bullet-active {
          background: #db2777 !important; /* Tailwind pink-600 */
        }
      `}</style>
    </div>
  );
};

export default AdCarousel;