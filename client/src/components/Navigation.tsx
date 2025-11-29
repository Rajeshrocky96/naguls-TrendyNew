import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Navigation = () => {
  const categories = [
    "Home",
    "Kurtis",
    "Kurti With Pant",
    "Festive Special",
    "Kurti Set",
    "Frock",
    "Lounge Wear",
    "Bottom Wear",
    "Dupatta",
    "Nighty",
    "Kids Collection",
  ];

  const [current, setCurrent] = useState("Home");
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border-b border-border sticky top-20 z-40 shadow-sm"
    >
      <div className="container mx-auto px-4 relative">
        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-card/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-card transition-all"
        >
          <ChevronLeft className="w-5 h-5 text-primary" />
        </button>

        <div
          ref={scrollRef}
          className="flex gap-6 py-4 overflow-x-auto scrollbar-hide scroll-smooth px-12"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setCurrent(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`whitespace-nowrap font-medium transition-colors px-4 py-2 rounded-lg ${current === category
                  ? "text-primary bg-primary/10"
                  : "text-foreground hover:text-primary"
                }`}
            >
              {category}
            </motion.button>
          ))}
        </div>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-card/80 backdrop-blur-sm p-2 rounded-full shadow-md hover:bg-card transition-all"
        >
          <ChevronRight className="w-5 h-5 text-primary" />
        </button>
      </div>
    </motion.nav>
  );
};

export default Navigation;
