import { useSearchParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SlidersHorizontal, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { searchProducts, allProducts } from "@/data/products";
import { useState, useMemo } from "react";

const categories = ["All", "Necklace", "Ring", "Bracelet", "Chain", "Pendant", "Earrings", "Kada", "Traditional Set", "Bangles", "Anklet", "Mala"];
const sortOptions = [
  { label: "Relevance", value: "relevance" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest First", value: "newest" },
];

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("relevance");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000]);
  const [showFilters, setShowFilters] = useState(false);

  const results = useMemo(() => {
    let products = query ? searchProducts(query) : allProducts.filter((p) => p.status === "active");
    if (selectedCategory !== "All") {
      products = products.filter((p) => p.category === selectedCategory);
    }
    products = products.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
    switch (sortBy) {
      case "price-asc": products = [...products].sort((a, b) => a.price - b.price); break;
      case "price-desc": products = [...products].sort((a, b) => b.price - a.price); break;
      case "newest": products = [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
    }
    return products;
  }, [query, selectedCategory, sortBy, priceRange]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-24 md:pt-32 pb-16">
        <div className="container">
          <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
              {query ? `Results for "${query}"` : "All Products"}
            </h1>
            <p className="text-muted-foreground">{results.length} product{results.length !== 1 ? "s" : ""} found</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:hidden">
              <Button variant="outline" onClick={() => setShowFilters(!showFilters)} className="w-full">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                {showFilters ? "Hide Filters" : "Show Filters"}
              </Button>
            </div>

            <motion.aside
              className={`lg:w-64 shrink-0 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}
              initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            >
              <div className="bg-card rounded-xl p-5 border border-border">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground">Category</h3>
                <div className="space-y-2">
                  {categories.map((cat) => (
                    <button key={cat} onClick={() => setSelectedCategory(cat)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedCategory === cat ? "bg-lavender-soft text-lavender-deep font-medium" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >{cat}</button>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-xl p-5 border border-border">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground">Price Range</h3>
                <div className="flex gap-2">
                  <input type="number" value={priceRange[0]} onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground" placeholder="Min" />
                  <span className="text-muted-foreground self-center">-</span>
                  <input type="number" value={priceRange[1]} onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground" placeholder="Max" />
                </div>
              </div>

              <div className="bg-card rounded-xl p-5 border border-border">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground">Sort By</h3>
                <div className="space-y-2">
                  {sortOptions.map((option) => (
                    <button key={option.value} onClick={() => setSortBy(option.value)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        sortBy === option.value ? "bg-lavender-soft text-lavender-deep font-medium" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >{option.label}</button>
                  ))}
                </div>
              </div>

              {(selectedCategory !== "All" || sortBy !== "relevance" || priceRange[0] !== 0 || priceRange[1] !== 10000) && (
                <Button variant="ghost" onClick={() => { setSelectedCategory("All"); setSortBy("relevance"); setPriceRange([0, 10000]); }} className="w-full">
                  <X className="h-4 w-4 mr-2" /> Clear All Filters
                </Button>
              )}
            </motion.aside>

            <div className="flex-1">
              {results.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
                  {results.map((product) => (
                    <ProductCard key={product.id} {...product} image={product.images[0]} />
                  ))}
                </div>
              ) : (
                <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <p className="text-4xl mb-4">💎</p>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-6">Try adjusting your search or filters.</p>
                  <Link to="/"><Button variant="default">Browse All Products</Button></Link>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SearchResults;
