import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import couplesImage from "@/assets/product-couples.jpg";

const products = [
  { id: "c1", name: "Infinity Couple Rings", price: 3499, originalPrice: 4299, image: couplesImage, category: "Ring Set", isBestseller: true },
  { id: "c2", name: "His & Hers Bracelets", price: 2799, image: couplesImage, category: "Bracelet Set", isNew: true },
  { id: "c3", name: "Mom & Dad Pendant Set", price: 2999, image: couplesImage, category: "Pendant Set" },
  { id: "c4", name: "King & Queen Chains", price: 3299, image: couplesImage, category: "Chain Set" },
  { id: "c5", name: "Mr & Mrs Ring Duo", price: 3999, originalPrice: 4999, image: couplesImage, category: "Ring Set", isBestseller: true },
  { id: "c6", name: "Soulmate Anklet Pair", price: 1799, image: couplesImage, category: "Anklet Set", isNew: true },
  { id: "c7", name: "Forever Together Lockets", price: 2599, image: couplesImage, category: "Locket Set" },
  { id: "c8", name: "Love Lock Bracelets", price: 2299, image: couplesImage, category: "Bracelet Set" },
  { id: "c9", name: "Twin Heart Pendants", price: 2899, originalPrice: 3599, image: couplesImage, category: "Pendant Set" },
  { id: "c10", name: "Matching Wedding Bands", price: 5999, image: couplesImage, category: "Ring Set", isBestseller: true },
];

const Couples = () => {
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
            <img src={couplesImage} alt="Couples Collection" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-xl text-primary-foreground">
                  <p className="text-sm uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">Couples</p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Two Hearts, One Story</h1>
                  <p className="text-lg text-primary-foreground/90 italic font-display">
                    "Two hearts, one story – beautifully intertwined in every piece."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <SectionHeader title="Couples Collection" quote="For souls that are meant to be together, forever." />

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

export default Couples;
