import { Helmet } from "react-helmet-async";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import ProductsSection from "@/components/home/ProductsSection";
import CategoriesSection from "@/components/home/CategoriesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>FR LEY Studios | LUTs, Presets & Actions Photoshop Premium</title>
        <meta
          name="description"
          content="Sublimez vos créations avec nos LUTs cinématiques, Presets Lightroom et Actions Photoshop professionnels. Conçus par des créateurs, pour les créateurs."
        />
        <meta
          name="keywords"
          content="LUTs, Presets, Actions Photoshop, retouche photo, éditing vidéo, cinematic LUTs, Lightroom presets"
        />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <HeroSection />
          <ProductsSection />
          <CategoriesSection />
          <TestimonialsSection />
          <CTASection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
