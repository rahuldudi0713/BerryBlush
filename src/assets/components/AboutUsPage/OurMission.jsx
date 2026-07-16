import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const OurMission = () => {
  return (
    <section className="bg-pink-50/50 rounded-[3rem] p-8 md:p-14 shadow-sm border border-pink-100 relative overflow-hidden">
      <div className="absolute -top-12 -right-12 w-40 h-40 bg-pink-200 rounded-full blur-2xl opacity-50"></div>
      <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-purple-200 rounded-full blur-2xl opacity-50"></div>

      <h2 className="text-4xl md:text-5xl text-primary-dark font-bold text-center font-fancy mb-6 relative z-10">
        Our Mission
      </h2>
      <div className="max-w-3xl mx-auto relative z-10">
        <p className="font-poppins text-lg text-center text-gray-700 mb-10 leading-relaxed">
          At BerryBlush, our mission is to empower individuals to embrace their unique style and express themselves with absolute confidence. We strive to create a welcoming space where everyone can discover products that elevate their everyday look.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "Curating high-quality accessories for diverse preferences.",
            "Creating a welcoming, inclusive space for everyone.",
            "Providing honest reviews and expert styling tips.",
            "Ensuring a seamless, supportive shopping experience."
          ].map((point, index) => (
            <div key={index} className="flex items-start gap-3 bg-white p-5 rounded-2xl shadow-sm border border-pink-50 hover:border-pink-300 transition-colors">
              <CheckCircle2 className="text-pink-500 shrink-0 mt-0.5" size={22} />
              <p className="font-poppins text-gray-700 font-medium">{point}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMission;