import React from "react";
import MegaMenu from "./components/MegaMenu";
import HeroBanner from "./components/HeroBanner";
import ProductCategories from "./components/ProductCategories";
import FeaturedProducts from "./components/FeaturedProducts";
import SEOSection from "./components/SEOSection";
import PromoBanner from "./components/PromoBanner";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="font-sans">
      <MegaMenu />
      <HeroBanner />
      <ProductCategories />
      <FeaturedProducts />
      <SEOSection />
      <PromoBanner />
      <Footer />
    </div>
  );
}

export default App;
