import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import banner1 from "@/assets/banner1.jpg";
import banner2 from "@/assets/banner2.jpg";
import banner3 from "@/assets/banner3.jpg";

const banners = [
  { id: 1, image: banner1, alt: "Fashion Collection 1" },
  { id: 2, image: banner2, alt: "Festive Special" },
  { id: 3, image: banner3, alt: "Kids Collection" },
];

const BannerSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const getSlidePosition = (index: number) => {
    const diff = index - currentIndex;
    if (diff === 0) return "center";
    if (diff === 1 || diff === -(banners.length - 1)) return "right";
    if (diff === -1 || diff === banners.length - 1) return "left";
    return "hidden";
  };

  return (
    <div className="relative w-full h-[400px] md:h-[600px] bg-muted overflow-hidden">
      <div className="relative h-full flex items-center justify-center">
        {banners.map((banner, index) => {
          const position = getSlidePosition(index);
          const isCenter = position === "center";

          return (
            <motion.div
              key={banner.id}
              className="absolute"
              initial={false}
              animate={{
                x:
                  position === "center"
                    ? "0%"
                    : position === "left"
                    ? "-80%"
                    : position === "right"
                    ? "80%"
                    : "0%",
                scale: isCenter ? 1 : 0.7,
                opacity: position === "hidden" ? 0 : isCenter ? 1 : 0.4,
                zIndex: isCenter ? 10 : 1,
              }}
              transition={{
                duration: 0.7,
                ease: [0.32, 0.72, 0, 1],
              }}
              style={{
                width: "70%",
                maxWidth: "1200px",
              }}
            >
              <div
                className="relative w-full h-[400px] md:h-[600px] rounded-2xl overflow-hidden shadow-2xl"
                style={{
                  transformStyle: "preserve-3d",
                  transform: isCenter ? "translateZ(0)" : "translateZ(-100px)",
                }}
              >
                <img
                  src={banner.image}
                  alt={banner.alt}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
      >
        <ChevronLeft className="w-6 h-6 text-primary" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all"
      >
        <ChevronRight className="w-6 h-6 text-primary" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {banners.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex
                ? "bg-primary w-8"
                : "bg-white/60 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerSlider;
