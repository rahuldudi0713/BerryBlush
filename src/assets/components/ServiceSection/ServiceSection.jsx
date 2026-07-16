import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Headset, RotateCcw, ShieldCheck } from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.1, delay: delay }}
      whileHover={{ 
        scale: 1.05, 
        backgroundColor: "rgba(249, 250, 251, 1)", 
        boxShadow: "0px 10px 30px rgba(0,0,0,0.5)" 
      }}
      className="flex flex-row items-start p-4 rounded-xl border- w-full h-full transition-all duration-300 hover:border-gray-200"
    >
      <div className="shrink-0 mr-3">
        <motion.div
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="p-1.5 text-gray-800"
        >
          <Icon size={22} strokeWidth={1.5} />
        </motion.div>
      </div>
      
      <div className="flex flex-col">
        <h3 className="font-serif text-base font-semibold tracking-wide text-gray-900 uppercase">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-gray-600 font-bold">
          {description}
        </p>
      </div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const services = [
    {
      icon: Truck,
      title: "Free Shipping",
      description: "Free shipping on all Prepaid orders above ₹299. We charge Extra ₹50 for all COD orders."
    },
    {
      icon: Headset,
      title: "Support",
      description: "Contact us between 12pm-5pm on whatsapp at +91-8571934xxx"
    },
    {
      icon: RotateCcw,
      title: "7 Days Return",
      description: "Simple returns within 7 days if the items are defective."
    },
    {
      icon: ShieldCheck,
      title: "100% Payment Secure",
      description: "We ensure secure payment with CASHFREE."
    }
  ];

  return (
    <section className="py-12 flex px-4 sm:px-6 lg:px-8 bg-white w-full">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              {...service} 
              delay={index * 0.1} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;