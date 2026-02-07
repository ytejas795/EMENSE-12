import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import forHimImage from "@/assets/product-for-him.jpg";

const products = [
  {
    id: "h1",
    name: "Silver Cuban Link Chain",
    price: 2499,
    originalPrice: 3299,
    image: forHimImage,
    category: "Chain",
    isBestseller: true,
  },
  {
    id: "h2",
    name: "Bold Statement Ring",
    price: 1299,
    image: forHimImage,
    category: "Ring",
    isNew: true,
  },
  {
    id: "h3",
    name: "Minimalist Leather Bracelet",
    price: 899,
    image: forHimImage,
    category: "Bracelet",
  },
  {
    id: "h4",
    name: "Classic Silver Cufflinks",
    price: 1599,
    image: forHimImage,
    category: "Cufflinks",
  },
  {
    id: "h5",
    name: "Stainless Steel Kada",
    price: 1199,
    originalPrice: 1499,
    image: forHimImage,
    category: "Kada",
    isNew: true,
  },
];

const ForHim = () => {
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
            <img
              src={forHimImage}
              alt="For Him Collection"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-xl text-primary-foreground">
                  <p className="text-sm uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">
                    For Him
                  </p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                    Bold & Refined
                  </h1>
                  <p className="text-lg text-primary-foreground/90 italic font-display">
                    "Elegance refined, strength defined – jewellery that speaks his language."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <SectionHeader
            title="Men's Collection"
            quote="For the man who knows that true strength lies in the details."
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

export default ForHim;
