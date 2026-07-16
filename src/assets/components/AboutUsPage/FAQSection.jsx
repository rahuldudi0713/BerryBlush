import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border border-pink-100 rounded-xl mb-4 overflow-hidden bg-white shadow-sm hover:shadow-md transition-all">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="w-full px-6 py-4 flex justify-between items-center bg-white text-left focus:outline-none cursor-pointer"
      >
        <span className="font-poppins font-semibold text-gray-800">{question}</span>
        <ChevronDown className={`text-pink-500 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} size={20} />
      </button>
      <div className={`px-6 text-gray-600 font-poppins text-sm leading-relaxed transition-all duration-300 ease-in-out ${isOpen ? 'pb-4 max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        {answer}
      </div>
    </div>
  );
};

const FAQSection = () => {
  return (
    <section className="max-w-3xl mx-auto w-full">
      <h2 className="text-4xl md:text-5xl text-primary-dark font-bold text-center font-fancy mb-10">
        Frequently Asked Questions
      </h2>
      <div>
        <FAQItem 
          question="Do you offer international shipping?" 
          answer="Currently, we ship all across India. We are working hard on partnering with international couriers to bring BerryBlush to the rest of the world very soon!" 
        />
        <FAQItem 
          question="What is your return policy?" 
          answer="We offer a simple 7-day return policy. If your item arrives defective or damaged, simply contact our support team within 7 days of delivery for a smooth return or exchange." 
        />
        <FAQItem 
          question="Is the jewelry skin-friendly?" 
          answer="Yes! We prioritize high-quality, hypoallergenic materials for our jewelry to ensure they are safe and comfortable for sensitive skin." 
        />
        <FAQItem 
          question="How can I track my order?" 
          answer="Once your order ships, you will receive an email and SMS with a tracking link so you can follow your package right to your doorstep." 
        />
      </div>
    </section>
  );
};

export default FAQSection;