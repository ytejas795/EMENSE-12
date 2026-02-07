import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Heart, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <motion.div className="text-center max-w-lg" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <motion.div className="mb-8" animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <Heart className="h-24 w-24 mx-auto text-lavender-bright fill-lavender-soft" />
        </motion.div>
        <h1 className="font-display text-6xl md:text-8xl font-bold text-gradient mb-4">404</h1>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">Lost in Love</h2>
        <p className="text-muted-foreground text-lg mb-8 italic font-display">"Oops! This page got lost in love. Let's find your way back to something beautiful."</p>
        <Link to="/"><Button variant="hero" size="xl"><Home className="h-5 w-5" />Back to Home</Button></Link>
        <motion.p className="mt-8 text-sm text-muted-foreground" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          Or explore our collections:
          <span className="block mt-2 space-x-3">
            <Link to="/bestsellers" className="text-primary hover:underline">Bestsellers</Link>
            <span>•</span>
            <Link to="/for-her" className="text-primary hover:underline">For Her</Link>
            <span>•</span>
            <Link to="/for-him" className="text-primary hover:underline">For Him</Link>
          </span>
        </motion.p>
      </motion.div>
    </div>
  );
};

export default NotFound;
