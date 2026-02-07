import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";

import devoteesImage from "@/assets/product-devotees.jpg";

const products = [
  {
    id: "d1",
    name: "Om Pendant with Chain",
    price: 1499,
    originalPrice: 1999,
    image: devoteesImage,
    category: "Pendant",
    isBestseller: true,
  },
  {
    id: "d2",
    name: "Rudraksha Bracelet",
    price: 899,
    image: devoteesImage,
    category: "Bracelet",
    isNew: true,
  },
  {
    id: "d3",
    name: "Ganesha Charm Ring",
    price: 1299,
    image: devoteesImage,
    category: "Ring",
  },
  {
    id: "d4",
    name: "Shiva Trishul Pendant",
    price: 1599,
    image: devoteesImage,
    category: "Pendant",
  },
  {
    id: "d5",
    name: "Buddha Peace Bracelet",
    price: 1199,
    originalPrice: 1499,
    image: devoteesImage,
    category: "Bracelet",
    isNew: true,
  },
  {
    id: "d6",
    name: "Lotus Meditation Ring",
    price: 999,
    image: devoteesImage,
    category: "Ring",
  },
  {
    id: "d7",
    name: "Divine Cross Pendant",
    price: 1399,
    image: devoteesImage,
    category: "Pendant",
  },
  {
    id: "d8",
    name: "Karma Circle Necklace",
    price: 1799,
    image: devoteesImage,
    category: "Necklace",
    isBestseller: true,
  },
  {
    id: "d9",
    name: "Crescent Moon Earrings",
    price: 899,
    image: devoteesImage,
    category: "Earrings",
  },
  {
    id: "d10",
    name: "Sacred Thread Bracelet",
    price: 599,
    image: devoteesImage,
    category: "Bracelet",
  },
];

const Devotees = () => {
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
              src={devoteesImage}
              alt="Devotees Collection"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-xl text-primary-foreground">
                  <p className="text-sm uppercase tracking-[0.3em] mb-3 text-primary-foreground/80">
                    Devotees
                  </p>
                  <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                    Faith & Devotion
                  </h1>
                  <p className="text-lg text-primary-foreground/90 italic font-display">
                    "Wear your faith close to your heart, let devotion be your adornment."
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <SectionHeader
            title="Spiritual Collection"
            quote="Divine pieces that connect you to your inner peace and spirituality."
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

export default Devotees;
