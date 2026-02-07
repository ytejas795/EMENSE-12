import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import HeroCarousel from "@/components/HeroCarousel";
import SectionHeader from "@/components/SectionHeader";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Gift, Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";

import heroImage from "@/assets/hero-jewelry.jpg";
import forHimImage from "@/assets/product-for-him.jpg";
import forHerImage from "@/assets/product-for-her.jpg";
import couplesImage from "@/assets/product-couples.jpg";
import traditionalImage from "@/assets/product-traditional.jpg";
import devoteesImage from "@/assets/product-devotees.jpg";

// Hero Carousel Data
const heroSlides = [
  {
    id: 1,
    image: heroImage,
    title: "The Essence of Love",
    subtitle: "EMENSE COLLECTION 2024",
    cta: "Explore Collection",
    link: "/bestsellers",
  },
  {
    id: 2,
    image: couplesImage,
    title: "Together Forever",
    subtitle: "COUPLE'S EDITION",
    cta: "Shop Couples",
    link: "/couples",
  },
  {
    id: 3,
    image: traditionalImage,
    title: "Heritage Reimagined",
    subtitle: "TRADITIONAL COLLECTION",
    cta: "Discover Tradition",
    link: "/traditional",
  },
];

// Sample Products Data
const bestsellers = [
  {
    id: "1",
    name: "Eternal Love Pendant",
    price: 2499,
    originalPrice: 3499,
    image: forHerImage,
    category: "Necklace",
    isBestseller: true,
  },
  {
    id: "2",
    name: "Bold Statement Chain",
    price: 1899,
    image: forHimImage,
    category: "Chain",
    isNew: true,
  },
  {
    id: "3",
    name: "Unity Ring Set",
    price: 3299,
    originalPrice: 4499,
    image: couplesImage,
    category: "Couples Ring",
    isBestseller: true,
  },
  {
    id: "4",
    name: "Divine Om Bracelet",
    price: 1299,
    image: devoteesImage,
    category: "Bracelet",
  },
  {
    id: "5",
    name: "Royal Heritage Set",
    price: 5999,
    originalPrice: 7999,
    image: traditionalImage,
    category: "Traditional Set",
    isNew: true,
  },
];

// Category Data
const categories = [
  {
    title: "For Him",
    description: "Bold and refined pieces for the modern gentleman",
    image: forHimImage,
    link: "/for-him",
    quote: "Elegance refined, strength defined – jewellery that speaks his language.",
  },
  {
    title: "For Her",
    description: "Exquisite designs that celebrate her radiance",
    image: forHerImage,
    link: "/for-her",
    quote: "She deserves the world, starting with something that sparkles as bright as her smile.",
  },
  {
    title: "Couples",
    description: "Matching pieces for souls intertwined",
    image: couplesImage,
    link: "/couples",
    quote: "Two hearts, one story – beautifully intertwined in every piece.",
  },
];

// Features Data
const features = [
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "Handcrafted with the finest materials",
  },
  {
    icon: Gift,
    title: "Gift Ready",
    description: "Beautiful packaging included",
  },
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every piece tells a story",
  },
  {
    icon: Star,
    title: "3-Day Returns",
    description: "Hassle-free return policy",
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-16 md:pt-20">
        <HeroCarousel slides={heroSlides} />
      </section>

      {/* Features Bar */}
      <section className="py-8 bg-lavender-light border-y border-border">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="flex items-center gap-3 justify-center md:justify-start"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="w-10 h-10 rounded-full bg-lavender-soft flex items-center justify-center">
                  <feature.icon className="h-5 w-5 text-lavender-deep" />
                </div>
                <div>
                  <p className="font-medium text-foreground text-sm">{feature.title}</p>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <SectionHeader
            subtitle="Most Loved"
            title="Bestsellers"
            quote="Loved by many, chosen by hearts – these are the pieces that never go out of style."
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link to="/bestsellers">
              <Button variant="outline" size="lg">
                View All Bestsellers
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-gradient-hero">
        <div className="container">
          <SectionHeader
            subtitle="Shop By Category"
            title="Find Your Perfect Piece"
            quote="Where every piece tells a story, and every story deserves to be cherished."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Traditional & Devotees Preview */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              className="relative h-[400px] rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src={traditionalImage} alt="Traditional Collection" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-primary-foreground">
                <p className="text-sm uppercase tracking-wider mb-2 text-primary-foreground/80">Embrace Heritage</p>
                <h3 className="font-display text-3xl font-bold mb-3">Traditional</h3>
                <p className="text-primary-foreground/80 mb-4 max-w-sm">Where heritage meets heart, and traditions become treasures.</p>
                <Link to="/traditional">
                  <Button variant="hero-outline" size="lg">
                    Explore Traditional
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              className="relative h-[400px] rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src={devoteesImage} alt="Devotees Collection" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/30 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-primary-foreground">
                <p className="text-sm uppercase tracking-wider mb-2 text-primary-foreground/80">Divine Connection</p>
                <h3 className="font-display text-3xl font-bold mb-3">Devotees</h3>
                <p className="text-primary-foreground/80 mb-4 max-w-sm">Wear your faith close to your heart, let devotion be your adornment.</p>
                <Link to="/devotees">
                  <Button variant="hero-outline" size="lg">
                    Explore Devotees
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gifting Ideas CTA */}
      <section className="py-20 md:py-28 bg-gradient-lavender">
        <div className="container">
          <motion.div
            className="text-center text-primary-foreground max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Gift className="h-12 w-12 mx-auto mb-6 animate-float" />
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Perfect Gifts for Every Occasion
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8">
              "The best gifts aren't just given; they're felt, remembered, and treasured forever."
            </p>
            <Link to="/gifting">
              <Button variant="hero-outline" size="xl">
                Explore Gifting Ideas
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Heart className="h-10 w-10 mx-auto mb-6 text-lavender-bright animate-heart-beat" />
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Join the EMENSE Family
            </h2>
            <p className="text-muted-foreground mb-8">
              Subscribe to love letters from EMENSE – exclusive offers, new arrivals, and heartfelt stories.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-5 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="hero" size="lg" type="submit">
                Subscribe
              </Button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
