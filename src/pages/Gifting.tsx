import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Heart, Users, Sparkles, Gift as GiftIcon, Star, HeartHandshake } from "lucide-react";
import { Link } from "react-router-dom";

import forHerImage from "@/assets/product-for-her.jpg";
import forHimImage from "@/assets/product-for-him.jpg";
import couplesImage from "@/assets/product-couples.jpg";

interface GiftCategoryProps {
  title: string;
  quote: string;
  icon: React.ElementType;
  image: string;
  delay: number;
}

const GiftCategory = ({ title, quote, icon: Icon, image, delay }: GiftCategoryProps) => (
  <motion.div
    className="group relative overflow-hidden rounded-2xl shadow-card"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: delay * 0.1 }}
    whileHover={{ y: -8 }}
  >
    <div className="aspect-[4/3] relative">
      <img
        src={image}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
      <div className="absolute inset-0 p-6 flex flex-col justify-end text-primary-foreground">
        <div className="w-12 h-12 rounded-full bg-primary/20 backdrop-blur-sm flex items-center justify-center mb-4">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="font-display text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm text-primary-foreground/80 italic">"{quote}"</p>
      </div>
    </div>
  </motion.div>
);

const giftCategories = [
  {
    title: "For Friends",
    quote: "Friends are the family we choose – gift them something unforgettable.",
    icon: Users,
    image: forHerImage,
  },
  {
    title: "For Besties",
    quote: "For the one who knows all your secrets and still loves you.",
    icon: Heart,
    image: forHerImage,
  },
  {
    title: "Sister-Brother",
    quote: "Bonded by blood, connected by love – a gift for your forever partner in crime.",
    icon: HeartHandshake,
    image: couplesImage,
  },
  {
    title: "Bromance",
    quote: "Brothers from another mother deserve jewellery as legendary as your friendship.",
    icon: Users,
    image: forHimImage,
  },
  {
    title: "Girlies / Girl Gang",
    quote: "Queens supporting queens – because your squad deserves to shine together.",
    icon: Sparkles,
    image: forHerImage,
  },
  {
    title: "Half Girlfriend/Boyfriend",
    quote: "When words aren't enough, let jewellery say what your heart feels.",
    icon: Heart,
    image: couplesImage,
  },
  {
    title: "One-Sided Love",
    quote: "Sometimes love is about giving without expecting – a silent promise in precious metal.",
    icon: Heart,
    image: forHerImage,
  },
  {
    title: "For In-Laws",
    quote: "Building bridges with grace, one thoughtful gift at a time.",
    icon: Star,
    image: couplesImage,
  },
];

const Gifting = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-24 md:pt-32 pb-16">
        <div className="container">
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GiftIcon className="h-16 w-16 mx-auto mb-6 text-lavender-bright animate-float" />
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gradient">
              Gifting Ideas
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground italic font-display">
              "The best gifts aren't just given; they're felt, remembered, and treasured forever."
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {giftCategories.map((category, index) => (
              <GiftCategory
                key={category.title}
                {...category}
                delay={index}
              />
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            className="mt-20 text-center bg-lavender-light rounded-2xl p-10 md:p-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
              Can't Decide?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Let us help you find the perfect gift. Explore our bestsellers or reach out for personalized recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/bestsellers">
                <button className="px-8 py-3 bg-gradient-lavender text-primary-foreground font-semibold rounded-xl hover:scale-105 transition-transform">
                  View Bestsellers
                </button>
              </Link>
              <Link to="/contact">
                <button className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary hover:text-primary-foreground transition-colors">
                  Contact Us
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Gifting;
