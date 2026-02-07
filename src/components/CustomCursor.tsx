import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = 
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']") ||
        target.closest("[data-cursor-hover]");
      setIsHovering(!!isInteractive);
    };

    window.addEventListener("mousemove", updateMousePosition);
    window.addEventListener("mousemove", handleElementHover);
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mousemove", handleElementHover);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Main cursor dot */}
          <motion.div
            className="pointer-events-none fixed z-[9999] mix-blend-difference"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: 1,
              scale: isClicking ? 0.8 : isHovering ? 1.5 : 1,
              x: mousePosition.x - 6,
              y: mousePosition.y - 6,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              type: "spring",
              stiffness: 500,
              damping: 28,
              mass: 0.5,
            }}
          >
            <div className="h-3 w-3 rounded-full bg-lavender-bright" />
          </motion.div>

          {/* Trailing cursor ring */}
          <motion.div
            className="pointer-events-none fixed z-[9998]"
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: isHovering ? 0.8 : 0.4,
              scale: isClicking ? 0.9 : isHovering ? 1.8 : 1,
              x: mousePosition.x - 20,
              y: mousePosition.y - 20,
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              type: "spring",
              stiffness: 150,
              damping: 20,
              mass: 0.8,
            }}
          >
            <div 
              className="h-10 w-10 rounded-full border-2 border-lavender-bright"
              style={{
                background: isHovering 
                  ? "radial-gradient(circle, hsl(272 46% 71% / 0.2) 0%, transparent 70%)" 
                  : "transparent"
              }}
            />
          </motion.div>

          {/* Sparkle effect on hover */}
          {isHovering && (
            <motion.div
              className="pointer-events-none fixed z-[9997]"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: mousePosition.x - 30,
                y: mousePosition.y - 30,
              }}
              transition={{
                opacity: { duration: 0.6, repeat: Infinity },
                x: { type: "spring", stiffness: 100, damping: 20 },
                y: { type: "spring", stiffness: 100, damping: 20 },
              }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                <path
                  d="M30 5L32 28L55 30L32 32L30 55L28 32L5 30L28 28L30 5Z"
                  fill="hsl(272 46% 71% / 0.3)"
                />
              </svg>
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  );
};

export default CustomCursor;
