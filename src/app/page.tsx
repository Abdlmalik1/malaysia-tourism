import Header from "@/components/ui/Header";
import HeroSection from "@/components/ui/HeroSection";
import CategoriesSection from "@/components//ui/CategoriesSection";
import FeaturedDestinations from "@/components/ui/FeaturedDestinations";
import TopAttractions from "@/components//ui/TopAttractions";
import WhyChooseUs from "@/components/WhyChooseUs";
import TripPlanner from "@/components/TripPlanner";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main dir="rtl">
      <Header />
      <HeroSection />
      <CategoriesSection />
      <FeaturedDestinations />
      <TopAttractions/>
      <WhyChooseUs/>
      <TripPlanner/>
      <Reviews/>
      <Footer/>
    </main>
  );
}
