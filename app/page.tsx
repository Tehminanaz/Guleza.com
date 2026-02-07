import HeroSection from "@/components/home/HeroSection";
import CategorySection from "@/components/home/CategorySection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import { getFeaturedProducts } from "@/lib/data/products";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <CategorySection />
        <FeaturedProducts products={featuredProducts} />

        {/* Offer Banner */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-heading font-bold mb-4">
              End of Season Sale
            </h2>
            <p className="text-xl mb-6 opacity-90">
              Up to 50% off on selected items. Limited time only!
            </p>
            <a
              href="/shop"
              className="inline-block bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition-colors"
            >
              Shop Sale
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
