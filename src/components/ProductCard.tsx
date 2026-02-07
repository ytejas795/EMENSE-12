import { motion } from "framer-motion";
import { Heart, Camera, Film, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category?: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

const ProductCard = ({ id, name, price, originalPrice, image, category, isNew, isBestseller }: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { isLoggedIn } = useAuth();
  const { addToWishlist, removeFromWishlist, isInWishlist, addToCart, isInCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();

  const liked = isInWishlist(id);
  const inCart = isInCart(id);
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isLoggedIn) { navigate(`/login?redirect=/product/${id}`); return; }
    if (liked) { removeFromWishlist(id); } else { addToWishlist(id); toast({ title: "Added to Wishlist! 💜" }); }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isLoggedIn) { navigate(`/login?redirect=/product/${id}`); return; }
    if (!inCart) {
      addToCart({ productId: id, name, price, image });
      toast({ title: "Added to Cart! 🛒" });
    }
  };

  return (
    <Link to={`/product/${id}`}>
      <motion.div
        className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-card transition-all duration-500"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -8 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-lavender-light">
          <motion.img src={image} alt={name} className="w-full h-full object-cover" animate={{ scale: isHovered ? 1.08 : 1 }} transition={{ duration: 0.6, ease: "easeOut" }} />
          <motion.div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" initial={{ opacity: 0 }} animate={{ opacity: isHovered ? 1 : 0 }} transition={{ duration: 0.3 }} />

          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isNew && <span className="px-3 py-1 text-xs font-semibold bg-lavender-bright text-primary-foreground rounded-full">NEW</span>}
            {isBestseller && <span className="px-3 py-1 text-xs font-semibold bg-gold text-foreground rounded-full">BESTSELLER</span>}
            {discount > 0 && <span className="px-3 py-1 text-xs font-semibold bg-rose text-primary-foreground rounded-full">-{discount}%</span>}
          </div>

          <motion.button
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-background/90 backdrop-blur-sm flex items-center justify-center shadow-soft"
            whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
            onClick={handleWishlist}
          >
            <Heart className={`h-5 w-5 transition-colors ${liked ? "fill-rose text-rose" : "text-muted-foreground"}`} />
          </motion.button>

          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs text-foreground"><Camera className="h-3 w-3" /> 4</span>
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-background/80 backdrop-blur-sm text-xs text-foreground"><Film className="h-3 w-3" /> 1</span>
          </div>

          <motion.div className="absolute bottom-12 left-4 right-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }} transition={{ duration: 0.3 }}>
            <button onClick={handleAddToCart} className="block w-full py-3 bg-background/95 backdrop-blur-sm text-foreground font-medium rounded-xl text-center hover:bg-primary hover:text-primary-foreground transition-colors">
              {inCart ? "View in Cart" : "Add to Cart"}
            </button>
          </motion.div>
        </div>

        <div className="p-4">
          {category && <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{category}</p>}
          <h3 className="font-display text-lg font-medium text-foreground mb-2 line-clamp-2">{name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-foreground">₹{price.toLocaleString()}</span>
            {originalPrice && <span className="text-sm text-muted-foreground line-through">₹{originalPrice.toLocaleString()}</span>}
          </div>
        </div>
      </motion.div>
    </Link>
  );
};

export default ProductCard;
