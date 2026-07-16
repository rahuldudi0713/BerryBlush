import React from 'react';
import AboutHero from '../components/AboutUsPage/AboutHero';
import OurMission from '../components/AboutUsPage/OurMission';
import OurValues from '../components/AboutUsPage/OurValues';
import Founders from '../components/AboutUsPage/Founders';
import FAQSection from '../components/AboutUsPage/FAQSection';
import ContactForm from '../components/AboutUsPage/ContactForm';


const AboutUs = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-32 w-full overflow-hidden">
        <AboutHero />
        <OurMission />
        <OurValues />
        <Founders />
        <FAQSection />
        <ContactForm />
    </div>
  );
};

export default AboutUs;