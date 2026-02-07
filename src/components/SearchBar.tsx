import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { searchProducts } from "@/data/products";
import { Product } from "@/types/product";

const SearchBar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }
    const timer = setTimeout(() => {
      const found = searchProducts(query).slice(0, 6);
      setResults(found);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <div className="flex items-center bg-muted rounded-xl border border-border focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/20 transition-all">
          <Search className="h-4 w-4 ml-3 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            className="flex-1 bg-transparent border-none outline-none px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(""); setResults([]); }}
              className="mr-2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </form>

      {/* Autocomplete Dropdown */}
      <AnimatePresence>
        {isOpen && results.length > 0 && (
          <motion.div
            className="absolute top-full left-0 right-0 mt-2 bg-background rounded-xl border border-border shadow-elevated z-50 overflow-hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {results.map((product) => (
              <Link
                key={product.id}
                to={`/product/${product.id}`}
                className="flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors"
                onClick={() => { setIsOpen(false); setQuery(""); }}
                data-cursor-hover
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-10 h-10 rounded-lg object-cover"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  ₹{product.price.toLocaleString()}
                </span>
              </Link>
            ))}
            <Link
              to={`/search?q=${encodeURIComponent(query)}`}
              className="block px-4 py-3 text-center text-sm text-primary font-medium hover:bg-muted transition-colors border-t border-border"
              onClick={() => { setIsOpen(false); setQuery(""); }}
              data-cursor-hover
            >
              View all results for "{query}"
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && query.length >= 2 && results.length === 0 && (
          <motion.div
            className="absolute top-full left-0 right-0 mt-2 bg-background rounded-xl border border-border shadow-elevated z-50 p-6 text-center"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <p className="text-muted-foreground text-sm">No products found for "{query}"</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
