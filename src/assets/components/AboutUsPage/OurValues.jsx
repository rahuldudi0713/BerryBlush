import React from 'react';
import { Heart, ShieldCheck, Leaf, Sparkles } from 'lucide-react';

const OurValues = () => {
  return (
    <section>
      <h2 className="text-4xl md:text-5xl text-primary-dark font-bold text-center font-fancy mb-12">
        Our Values
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-pink-100 transition-all duration-300 group">
          <div className="p-4 bg-pink-100 text-pink-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform rotate-3">
            <Heart size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 font-poppins">Inclusivity</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Celebrating diversity in all forms and ensuring our collections cater to a wide range of unique styles.
          </p>
        </div>

        <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-pink-100 transition-all duration-300 group">
          <div className="p-4 bg-purple-100 text-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform -rotate-3">
            <ShieldCheck size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 font-poppins">Authenticity</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Providing honest transparency, high-quality materials, and expert tips you can genuinely trust.
          </p>
        </div>

        <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-pink-100 transition-all duration-300 group">
          <div className="p-4 bg-green-100 text-green-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform rotate-3">
            <Leaf size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 font-poppins">Sustainability</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Committed to eco-friendly packaging and promoting responsible fashion practices for our planet.
          </p>
        </div>

        <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-white shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-pink-100 transition-all duration-300 group">
          <div className="p-4 bg-yellow-100 text-yellow-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform -rotate-3">
            <Sparkles size={32} />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 font-poppins">Empowerment</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Passionate about giving you the tools and accessories to feel beautiful and confident every single day.
          </p>
        </div>
      </div>
    </section>
  );
};

export default OurValues;