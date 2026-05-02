import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AutoImageChangerProps {
  images: string[];
  alt: string;
  interval?: number;
  objectFit?: 'cover' | 'contain' | 'cover object-top';
}

const AutoImageChanger = ({ 
  images, 
  alt, 
  interval = 3000, 
  objectFit = 'cover' 
}: AutoImageChangerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const fitClass = objectFit === 'contain'
    ? 'object-contain'
    : objectFit === 'cover'
      ? 'object-cover'
      : 'object-cover object-top';

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="w-full h-full relative">
      <AnimatePresence>
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className={`w-full h-full ${fitClass} absolute inset-0`}
        />
      </AnimatePresence>
    </div>
  );
};

export default AutoImageChanger;
