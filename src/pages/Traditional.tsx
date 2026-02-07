import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import traditionalImage from "@/assets/product-traditional.jpg";

const products = [
  {
    id: "t1",
    name: "Kundan Bridal Set",
    price: 8999,
    originalPrice: 11999,
    image: traditionalImage,
    category: "Bridal Set",
    isBestseller: true,
  },
  {
    id: "t2",
    name: "Temple Necklace",
    price: 5999,
    image: traditionalImage,
    category: "Necklace",
    isNew: true,
  },
  {
    id: "t3",
    name: "Antique Jhumka Earrings",
    price: 2499,
    image: traditionalImage,
    category: "Earrings",
  },
  {
    id: "t4",
    name: "Meenakari Bangle Set",
    price: 3299,
    image: traditionalImage,
    category: "Bangles",
  },
  {
    id: "t5",
    name: "Royal Maang Tikka",
    price: 1899,
    originalPrice: 2499,
    image: traditionalImage,
    category: "Maang Tikka",
  },
  {
    id: "t6",
    name: "Polki Diamond Choker",
    price: 7999,
    image: traditionalImage,
    category: "Choker",
    isBestseller: true,
  },
  {
    id: "t7",
    name: "Pearl Nose Ring",
    price: 999,
    image: traditionalImage,
    category: "Nose Ring",
    isNew: true,
  },
  {
    id: "t8",
    name: "Ethnic Toe Ring Set",
    price: 699,
    image: traditionalImage,
    category: "Toe Rings",
  },
  {
    id: "t9",
    name: "Traditional Kamarbandh",
    price: 4599,
    originalPrice: 5999,
    image: traditionalImage,
    category: "Waist Belt",
  },
  {
    id: "t10",
    name: "Heritage Payal Anklets",
    price: 2199,
    image: traditionalImage,
    category: "Anklets",
  },
];

const Traditional = () => {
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
              src={traditionalImage}
              alt="Traditional Collection"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-xl text-primary-foreground">
                  <p className="text-sm uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">
                    Traditional
                  </p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                    Heritage Treasures
                  </h1>
                  <p className="text-lg text-primary-foreground/90 italic font-display">
                    "Where heritage meets heart, and traditions become treasures."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <SectionHeader
            title="Traditional Collection"
            quote="Celebrating our roots with every intricate design and timeless piece."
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

export default Traditional;
