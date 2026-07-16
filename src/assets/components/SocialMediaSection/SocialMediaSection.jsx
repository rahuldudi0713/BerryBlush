import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation, Autoplay } from 'swiper/modules';
import { Instagram, Facebook, Youtube, ChevronLeft, ChevronRight } from 'lucide-react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation'; 

const SocialMediaSection = () => {
  // Doubled the array to ensure Swiper always has enough cards to balance both sides perfectly
  const socialVideos = [
    { id: 1, src: "../../../../SocialVideo/video1.mp4" }, 
    { id: 2, src: "../../../../SocialVideo/video2.mp4" },
    { id: 3, src: "../../../../SocialVideo/video1.mp4" },
    { id: 4, src: "../../../../SocialVideo/video2.mp4" },
    { id: 5, src: "../../../../SocialVideo/video1.mp4" },
    { id: 6, src: "../../../../SocialVideo/video2.mp4" }, 
    { id: 7, src: "../../../../SocialVideo/video1.mp4" },
    // { id: 8, src: "../../../../SocialVideo/video1.mp4" },  
    // { id: 9, src: "../../../../SocialVideo/video1.mp4" },
    // { id: 10, src: "../../../../SocialVideo/video1.mp4" },
  ];

  return (
    <section className="py-16 bg-white overflow-hidden w-full">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        
        {/* Section Heading */}
        <h2 className="text-4xl md:text-5xl font-fancy font-bold text-primary-dark mb-6">
          Follow Us On
        </h2>

        {/* Social Tags */}
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-12">
          <a href="https://instagram.com/berryblush" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-lg font-semibold text-gray-700 hover:text-pink-600 transition-colors group">
            <Instagram className="text-pink-600 group-hover:scale-110 transition-transform" /> 
            Insta: BerryBlush
          </a>
          <a href="https://facebook.com/berryblush" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-lg font-semibold text-gray-700 hover:text-blue-600 transition-colors group">
            <Facebook className="text-blue-600 group-hover:scale-110 transition-transform" /> 
            FaceBook: Berry Blush
          </a>
          <a href="https://youtube.com/berryblush" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-lg font-semibold text-gray-700 hover:text-red-600 transition-colors group">
            <Youtube className="text-red-600 group-hover:scale-110 transition-transform" /> 
            YouTube: BerryBlush
          </a>
        </div>

        {/* 3D Video Carousel Container */}
        <div className="w-full relative mx-auto py-8">
          
          {/* Custom Left/Right Navigation Arrows */}
          <button className="swiper-prev-btn absolute left-2 md:left-8 top-[45%] -translate-y-1/2 z-30 p-3 bg-white/90 rounded-full shadow-xl text-gray-800 hover:bg-pink-600 hover:text-white transition-all cursor-pointer">
            <ChevronLeft size={32} />
          </button>
          
          <button className="swiper-next-btn absolute right-2 md:right-8 top-[45%] -translate-y-1/2 z-30 p-3 bg-white/90 rounded-full shadow-xl text-gray-800 hover:bg-pink-600 hover:text-white transition-all cursor-pointer">
            <ChevronRight size={32} />
          </button>

          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true} 
            loopedSlides={4} // Helps Swiper track the original number of unique slides
            // autoplay={{
            //   delay: 3000, 
            //   disableOnInteraction: false, 
            // }}
            coverflowEffect={{
              rotate: 25,       
              stretch: 70,       
              depth: 100,       
              modifier: 1,      
              slideShadows: true, 
            }}
            navigation={{
              prevEl: '.swiper-prev-btn',
              nextEl: '.swiper-next-btn',
            }}
            pagination={{ 
              clickable: true,
              dynamicBullets: true 
            }}
            modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
            className="w-full pb-24 pt-4 overflow-visible"
          >
            {socialVideos.map((vid, index) => (
              <SwiperSlide key={`${vid.id}-${index}`} className="rounded-2xl overflow-hidden bg-black border-2 border-transparent custom-card-shadow">
                <video
                  src={vid.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        
      </div>

      {/* Custom styles */}
      <style>{`
        /* Card Dimensions & 3D Drop Shadow */
        .swiper-slide {
          background-position: center;
          background-size: cover;
          width: 260px;
          height: 400px;
        }
        
        @media (min-width: 768px) {
          .swiper-slide {
            width: 320px;
            height: 500px;
          }
        }

        /* Highly visible ground shadow */
        .custom-card-shadow {
          filter: drop-shadow(0 25px 20px rgba(0, 0, 0, 0.45));
        }

        /* Forces pagination dots below the cards */
        .swiper-pagination {
          bottom: 0px !important; 
        }

        /* Swiper Pagination Theme */
        .swiper-pagination-bullet-active {
          background: #db2777 !important; 
        }
      `}</style>
    </section>
  );
};

export default SocialMediaSection;