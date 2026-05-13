import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrustedBySection from "@/components/TrustedBySection";
import CollectionGrid from "@/components/CollectionGrid";
import USPSection from "@/components/USPSection";
import CraftVideoSection from "@/components/CraftVideoSection";
import PromSection from "@/components/PromSection";
import HighlightSection from "@/components/HighlightSection";
import FeaturedPiece from "@/components/FeaturedPiece";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <AnnouncementBar />
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      {/* Events & Press is inside TrustedBySection */}
      <CollectionGrid />
      <USPSection />
      <CraftVideoSection />
      <PromSection />
      <HighlightSection />
      <FeaturedPiece />
      <NewsletterSection />
      <Footer />
    </div>
  );
};

export default Index;
