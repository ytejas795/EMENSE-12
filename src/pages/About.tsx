import { motion } from "framer-motion";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Heart, Sparkles, Shield, Gift } from "lucide-react";

import heroImage from "@/assets/hero-jewelry.jpg";

const values = [
  {
    icon: Heart,
    title: "Made with Love",
    description: "Every piece is crafted with passion and care, reflecting the emotions it's meant to express.",
  },
  {
    icon: Sparkles,
    title: "Quality First",
    description: "We use only the finest materials to ensure lasting beauty and durability.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    description: "Honest pricing, authentic products, and a hassle-free shopping experience.",
  },
  {
    icon: Gift,
    title: "Perfect Gifting",
    description: "Each piece comes beautifully packaged, ready to create unforgettable moments.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16">
        <div className="container">
          <motion.div
            className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={heroImage}
              alt="About EMENSE"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/60 to-transparent" />
            <div className="absolute inset-0 flex items-center">
              <div className="container">
                <div className="max-w-2xl text-primary-foreground">
                  <motion.p
                    className="text-sm uppercase tracking-[0.3em] mb-4 text-primary-foreground/80"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    Our Story
                  </motion.p>
                  <motion.h1
                    className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    EMENSE: The Essence of Love
                  </motion.h1>
                  <motion.p
                    className="text-lg md:text-xl text-primary-foreground/90 italic font-display"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    "We don't just create jewellery; we craft emotions, memories, and moments that last forever."
                  </motion.p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Story Section */}
          <div className="max-w-4xl mx-auto mb-20">
            <motion.div
              className="prose prose-lg mx-auto text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Journey
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                EMENSE was born from a simple belief: jewellery is more than adornment—it's a language of love. 
                Founded with a passion for crafting pieces that speak to the Gen-Z heart, we blend modern aesthetics 
                with timeless traditions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                From bold statement pieces for him to delicate designs for her, from matching couple sets to 
                spiritual devotee collections—every piece in our collection tells a story. A story of love, 
                connection, faith, and celebration.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Based in India, we take pride in creating artificial jewellery that doesn't compromise on style 
                or quality. Our mission is simple: to make every moment memorable with pieces that resonate 
                with your emotions.
              </p>
            </motion.div>
          </div>

          {/* Values Section */}
          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
              What We Stand For
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  className="text-center p-6 rounded-2xl bg-lavender-light"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-lavender flex items-center justify-center">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-display text-xl font-bold mb-3">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Why EMENSE for Gen-Z */}
          <motion.div
            className="bg-gradient-lavender rounded-2xl p-10 md:p-16 text-center text-primary-foreground"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
              Why Gen-Z Loves EMENSE
            </h2>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-3xl mx-auto mb-8">
              We understand that your generation values authenticity, self-expression, and meaningful connections. 
              Our jewellery isn't just an accessory—it's a statement, a gift, an emotion. Whether you're treating 
              yourself or celebrating someone special, EMENSE is here to make every moment shine.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Trendy Designs", "Affordable Luxury", "Quick Shipping", "Easy Returns"].map((tag) => (
                <span
                  key={tag}
                  className="px-6 py-2 bg-primary-foreground/20 backdrop-blur-sm rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
