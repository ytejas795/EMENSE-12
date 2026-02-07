import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
  quote: string;
}

const CategoryCard = ({ title, description, image, link, quote }: CategoryCardProps) => {
  return (
    <Link to={link}>
      <motion.div
        className="group relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-card"
        whileHover={{ y: -8 }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <motion.img src={image} alt={title} className="absolute inset-0 w-full h-full object-cover" whileHover={{ scale: 1.1 }} transition={{ duration: 0.8, ease: "easeOut" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end text-primary-foreground">
          <motion.div initial={{ y: 20, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">{title}</h3>
            <p className="text-primary-foreground/80 mb-4 line-clamp-2">{description}</p>
            <p className="text-sm italic text-primary-foreground/70 mb-4 line-clamp-2">"{quote}"</p>
            <motion.div className="inline-flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all">
              Explore Collection <ArrowRight className="h-4 w-4" />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </Link>
  );
};

export default CategoryCard;
