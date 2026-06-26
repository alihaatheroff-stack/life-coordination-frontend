import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface FlashMontageProps {
  images: string[];
  flashInterval?: number;
  className?: string;
}

const FlashMontage = ({
  images,
  flashInterval = 400,
  className = "",
}: FlashMontageProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, flashInterval);

    return () => clearInterval(interval);
  }, [images.length, flashInterval]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`Flash ${currentIndex + 1}`}
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
        />
      </AnimatePresence>
      
      {/* Dramatic flash overlay effect */}
      <motion.div
        key={`flash-${currentIndex}`}
        className="absolute inset-0 bg-white pointer-events-none"
        initial={{ opacity: 0.6 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
      />
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
    </div>
  );
};

export { FlashMontage };
