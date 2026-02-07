import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight } from "lucide-react";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

const ProductGallery = ({ images, productName }: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const goToPrevious = () => setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  const goToNext = () => setSelectedIndex((prev) => (prev + 1) % images.length);

  return (
    <>
      <div className="space-y-4">
        <motion.div
          className="relative aspect-square rounded-2xl overflow-hidden bg-lavender-light cursor-pointer group"
          onClick={() => setIsLightboxOpen(true)}
          whileHover={{ scale: 1.01 }}
        >
          <AnimatePresence mode="wait">
            <motion.img key={selectedIndex} src={images[selectedIndex]} alt={`${productName} - Image ${selectedIndex + 1}`} className="w-full h-full object-cover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
          </AnimatePresence>
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors flex items-center justify-center">
            <ZoomIn className="h-8 w-8 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
          </div>
          <div className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-foreground/60 text-primary-foreground text-xs backdrop-blur-sm">{selectedIndex + 1} / {images.length}</div>
        </motion.div>

        <div className="grid grid-cols-4 gap-3">
          {images.map((img, index) => (
            <motion.button key={index} onClick={() => setSelectedIndex(index)}
              className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all ${index === selectedIndex ? "border-primary shadow-soft" : "border-transparent hover:border-border"}`}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            >
              <img src={img} alt={`${productName} thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              {index === selectedIndex && <motion.div layoutId="gallery-indicator" className="absolute inset-0 border-2 border-primary rounded-xl" />}
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div className="fixed inset-0 z-[100] bg-foreground/95 flex items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsLightboxOpen(false)}>
            <button onClick={() => setIsLightboxOpen(false)} className="absolute top-6 right-6 w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors z-10"><X className="h-6 w-6" /></button>
            <button onClick={(e) => { e.stopPropagation(); goToPrevious(); }} className="absolute left-4 md:left-8 w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors z-10"><ChevronLeft className="h-6 w-6" /></button>
            <button onClick={(e) => { e.stopPropagation(); goToNext(); }} className="absolute right-4 md:right-8 w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/20 transition-colors z-10"><ChevronRight className="h-6 w-6" /></button>
            <motion.div className="max-w-4xl max-h-[85vh] mx-4" onClick={(e) => e.stopPropagation()} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}>
              <AnimatePresence mode="wait">
                <motion.img key={selectedIndex} src={images[selectedIndex]} alt={`${productName} - Image ${selectedIndex + 1}`} className="max-w-full max-h-[85vh] object-contain rounded-lg" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.2 }} />
              </AnimatePresence>
            </motion.div>
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((_, index) => (
                <button key={index} onClick={(e) => { e.stopPropagation(); setSelectedIndex(index); }} className={`h-2 rounded-full transition-all ${index === selectedIndex ? "w-8 bg-primary-foreground" : "w-2 bg-primary-foreground/40"}`} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductGallery;
