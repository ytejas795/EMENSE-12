import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Heart, ShoppingBag, Share2, Star, Camera, Film } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductGallery from "@/components/ProductGallery";
import VideoPlayer from "@/components/VideoPlayer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { getProductById, allProducts } from "@/data/products";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const { isLoggedIn } = useAuth();
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist, isInCart } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 text-center container">
          <h1 className="font-display text-3xl font-bold mb-4">Product Not Found</h1>
          <p className="text-muted-foreground mb-8">The product you're looking for doesn't exist.</p>
          <Link to="/"><Button variant="default">Back to Home</Button></Link>
        </div>
        <Footer />
      </div>
    );
  }

  const liked = isInWishlist(product.id);
  const inCart = isInCart(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const related = allProducts
    .filter((p) => p.id !== product.id && (p.gender === product.gender || p.category === product.category))
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!isLoggedIn) {
      navigate(`/login?redirect=/product/${product.id}`);
      return;
    }
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
    });
    toast({ title: "Added to Cart! 🛒", description: `${product.name} added to your cart.` });
  };

  const handleToggleWishlist = () => {
    if (!isLoggedIn) {
      navigate(`/login?redirect=/product/${product.id}`);
      return;
    }
    if (liked) {
      removeFromWishlist(product.id);
      toast({ title: "Removed from Wishlist", description: `${product.name} removed.` });
    } else {
      addToWishlist(product.id);
      toast({ title: "Added to Wishlist! 💜", description: `${product.name} saved to wishlist.` });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 md:pt-32 pb-16">
        <div className="container">
          <motion.div className="flex items-center gap-2 text-sm text-muted-foreground mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <Link to={`/${product.gender === "Male" ? "for-him" : product.gender === "Female" ? "for-her" : product.gender === "Couples" ? "couples" : "bestsellers"}`} className="hover:text-foreground transition-colors">
              {product.gender === "Male" ? "For Him" : product.gender === "Female" ? "For Her" : product.gender === "Couples" ? "Couples" : "All"}
            </Link>
            <span>/</span>
            <span className="text-foreground">{product.name}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <ProductGallery images={product.images} productName={product.name} />
            </motion.div>

            <motion.div className="space-y-6" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="flex items-center gap-2 flex-wrap">
                {product.isNew && <span className="px-3 py-1 text-xs font-semibold bg-lavender-bright text-primary-foreground rounded-full">NEW ARRIVAL</span>}
                {product.isBestseller && <span className="px-3 py-1 text-xs font-semibold bg-gold text-foreground rounded-full">BESTSELLER</span>}
                {discount > 0 && <span className="px-3 py-1 text-xs font-semibold bg-rose text-primary-foreground rounded-full">{discount}% OFF</span>}
              </div>

              <div>
                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">{product.category}</p>
                <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">{product.name}</h1>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className={`h-4 w-4 ${star <= 4 ? "fill-gold text-gold" : "text-border"}`} />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(128 reviews)</span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-foreground">₹{product.price.toLocaleString()}</span>
                {product.originalPrice && <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>}
                {discount > 0 && <span className="text-sm font-semibold text-primary">Save ₹{((product.originalPrice || 0) - product.price).toLocaleString()}</span>}
              </div>

              <p className="text-muted-foreground leading-relaxed">{product.description}</p>

              <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-border">
                <div><p className="text-xs text-muted-foreground uppercase tracking-wider">Metal Type</p><p className="font-medium text-foreground">{product.metalType}</p></div>
                <div><p className="text-xs text-muted-foreground uppercase tracking-wider">SKU</p><p className="font-medium text-foreground">{product.sku}</p></div>
                <div><p className="text-xs text-muted-foreground uppercase tracking-wider">Category</p><p className="font-medium text-foreground">{product.category}</p></div>
                <div><p className="text-xs text-muted-foreground uppercase tracking-wider">Availability</p><p className={`font-medium ${product.stock > 0 ? "text-primary" : "text-destructive"}`}>{product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}</p></div>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5"><Camera className="h-4 w-4" /><span>{product.images.length} photos</span></div>
                <div className="flex items-center gap-1.5"><Film className="h-4 w-4" /><span>1 video</span></div>
              </div>

              <div className="flex gap-3">
                <Button variant="hero" size="xl" className="flex-1" onClick={handleAddToCart} disabled={inCart}>
                  <ShoppingBag className="h-5 w-5" />
                  {inCart ? "In Cart" : "Add to Cart"}
                </Button>
                <Button variant="outline" size="xl" className={liked ? "text-rose border-rose" : ""} onClick={handleToggleWishlist}>
                  <Heart className={`h-5 w-5 ${liked ? "fill-rose" : ""}`} />
                </Button>
                <Button variant="outline" size="xl">
                  <Share2 className="h-5 w-5" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 text-xs bg-lavender-soft text-lavender-deep rounded-full">{tag}</span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div className="mt-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-2xl font-bold mb-6 text-foreground">Product Video</h2>
            <div className="max-w-3xl">
              <VideoPlayer src={product.video || undefined} poster={product.images[0]} title={product.name} />
            </div>
          </motion.div>

          {related.length > 0 && (
            <motion.div className="mt-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="font-display text-2xl font-bold mb-8 text-foreground">You May Also Like</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                {related.map((p) => (<ProductCard key={p.id} {...p} image={p.images[0]} />))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ProductDetail;
