import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  quote?: string;
  align?: "left" | "center";
}

const SectionHeader = ({ title, subtitle, quote, align = "center" }: SectionHeaderProps) => {
  return (
    <motion.div
      className={`mb-10 md:mb-14 ${align === "center" ? "text-center" : "text-left"}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {subtitle && (
        <p className="text-sm uppercase tracking-[0.3em] text-primary mb-3">
          {subtitle}
        </p>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
        {title}
      </h2>
      {quote && (
        <p className="quote-text text-lg md:text-xl max-w-2xl mx-auto">
          "{quote}"
        </p>
      )}
    </motion.div>
  );
};

export default SectionHeader;
