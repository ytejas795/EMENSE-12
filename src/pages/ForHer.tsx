import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import forHerImage from "@/assets/product-for-her.jpg";

const products = [
  { id: "s1", name: "Crystal Heart Pendant", price: 2299, originalPrice: 2999, image: forHerImage, category: "Pendant", isBestseller: true },
  { id: "s2", name: "Rose Gold Infinity Bracelet", price: 1899, image: forHerImage, category: "Bracelet", isNew: true },
  { id: "s3", name: "Pearl Drop Earrings", price: 1499, image: forHerImage, category: "Earrings" },
  { id: "s4", name: "Butterfly Charm Anklet", price: 999, image: forHerImage, category: "Anklet", isNew: true },
  { id: "s5", name: "Diamond-Cut Finger Ring", price: 1799, originalPrice: 2299, image: forHerImage, category: "Ring" },
];

const ForHer = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 md:pt-32 pb-16">
        <div className="container">
          <motion.div
            className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img src={forHerImage} alt="For Her Collection" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-xl text-primary-foreground">
                  <p className="text-sm uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">For Her</p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Grace & Beauty</h1>
                  <p className="text-lg text-primary-foreground/90 italic font-display">
                    "She deserves the world, starting with something that sparkles as bright as her smile."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <SectionHeader title="Women's Collection" quote="For the woman who shines from within and beyond." />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ForHer;
