import React from 'react';

const AboutHero = () => {
  return (
    <section>
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        <div className="w-full md:w-3/5 flex flex-col gap-6 relative">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-pink-100 rounded-full blur-3xl opacity-60 -z-10"></div>
          
          <h1 className="text-5xl md:text-6xl text-primary-dark font-bold font-fancy mb-2">
            Discover <span className="bg-linear-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">BerryBlush</span>
          </h1>
          <p className="font-poppins text-lg text-gray-700 leading-relaxed border-l-4 border-pink-400 pl-4">
            Your ultimate destination for all things sparkle and style. We are passionate about helping you discover the perfect pieces that enhance your natural beauty and boost your confidence.
          </p>
          <p className="font-poppins text-lg text-gray-700 leading-relaxed">
            Whether you're looking for everyday essentials or standout statement pieces, we've got you covered. Our team of accessory enthusiasts is dedicated to bringing you the latest trends, expert styling tips, and a completely seamless shopping experience. Join us on this journey to express yourself!
          </p>
        </div>

        <div className="w-full md:w-2/5 flex justify-center relative">
          <div className="relative max-w-sm w-full">
            <div className="absolute inset-0 bg-purple-200 rounded-[2.5rem] rotate-6 scale-105 -z-20 transition-transform hover:rotate-12 duration-500"></div>
            <div className="absolute inset-0 bg-pink-200 rounded-[2.5rem] -rotate-3 scale-105 -z-10"></div>
            
            <img 
              className="w-full h-auto rounded-[2.5rem] shadow-xl object-cover border-4 border-white relative z-10" 
              src="https://i.pinimg.com/1200x/ec/a8/c2/eca8c2b89457f39d917bc885be888742.jpg" 
              alt="BerryBlush About Us" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;