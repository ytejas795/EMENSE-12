import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import heroImage from "@/assets/hero-jewelry.jpg";
import forHerImage from "@/assets/product-for-her.jpg";
import forHimImage from "@/assets/product-for-him.jpg";
import couplesImage from "@/assets/product-couples.jpg";
import traditionalImage from "@/assets/product-traditional.jpg";
import devoteesImage from "@/assets/product-devotees.jpg";

const products = [
  {
    id: "b1",
    name: "Eternal Love Pendant",
    price: 2499,
    originalPrice: 3499,
    image: forHerImage,
    category: "Necklace",
    isBestseller: true,
  },
  {
    id: "b2",
    name: "Unity Ring Set",
    price: 3299,
    originalPrice: 4499,
    image: couplesImage,
    category: "Couples Ring",
    isBestseller: true,
  },
  {
    id: "b3",
    name: "Bold Statement Chain",
    price: 1899,
    image: forHimImage,
    category: "Chain",
    isBestseller: true,
  },
  {
    id: "b4",
    name: "Royal Heritage Set",
    price: 5999,
    originalPrice: 7999,
    image: traditionalImage,
    category: "Traditional Set",
    isBestseller: true,
  },
  {
    id: "b5",
    name: "Divine Om Bracelet",
    price: 1299,
    image: devoteesImage,
    category: "Bracelet",
    isBestseller: true,
  },
];

const Bestsellers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-16">
        <div className="container">
          <motion.div
            className="relative h-[300px] md:h-[400px] rounded-2xl overflow-hidden mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={heroImage}
              alt="Bestsellers"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-xl text-primary-foreground">
                  <p className="text-sm uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">
                    Most Loved
                  </p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                    Our Bestsellers
                  </h1>
                  <p className="text-lg text-primary-foreground/90 italic font-display">
                    "Loved by many, chosen by hearts – these are the pieces that never go out of style."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <SectionHeader
            title="Bestselling Collection"
            quote="The pieces that have captured hearts across the nation."
          />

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

export default Bestsellers;
