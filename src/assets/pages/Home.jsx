import Banner from "../components/Banner";
import CategorySection from "../components/HomePageCategorySection/CategorySection";
import OfferBar from "../components/OfferBar";
// import Navbar from "../components/navbar";
// import TagLine from "../components/TagLine";
// import Trending from "../components/HomePageTrendingSection/Trending";
import TrendingSection from "../components/HomePageTrendingSection/TrendingSection";
import BerryBlushInfo from "../components/HomePageAboutSection/BerryBlushInfo";
import ServicesSection from "../components/ServiceSection/ServiceSection";
import AdCarousel from "../components/Adds/AdCarousel";
import SocialMediaSection from "../components/SocialMediaSection/SocialMediaSection";
import ContactForm from "../components/AboutUsPage/ContactForm";


const Home = () => {
  return (
    <>
    {/* <TagLine/> */}
    {/* <Navbar/>  */}
    <Banner/>
    <OfferBar/>
    <CategorySection/>
    {/* <Trending/> */}
    <TrendingSection/>
    <AdCarousel/> 
    <BerryBlushInfo/>
    <SocialMediaSection />
    <ServicesSection/>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-32 w-full overflow-hidden">

    <ContactForm />
    </div>
    </>
  );
};

export default Home;