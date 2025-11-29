import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import BannerSlider from "@/components/BannerSlider";
import OffersSection from "@/components/OffersSection";
import ProductGrid from "@/components/ProductGrid";
import InteractiveSections from "@/components/InteractiveSections";
import Highlights from "@/components/Highlights";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Navigation />
      <BannerSlider />
      <InteractiveSections />
      <OffersSection />
      <ProductGrid />
      <Highlights />
      <Footer />
    </div>
  );
};

export default Home;
