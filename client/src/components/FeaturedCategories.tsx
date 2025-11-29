import { motion } from "framer-motion";
import { Sparkles, Shirt, Home, Gift } from "lucide-react";

const categories = [
  {
    name: "New Arrivals",
    icon: <Sparkles className="w-8 h-8" />,
    color: "from-pink-500 to-rose-500",
    items: "250+ Items",
  },
  {
    name: "Festive Wear",
    icon: <Shirt className="w-8 h-8" />,
    color: "from-purple-500 to-indigo-500",
    items: "180+ Items",
  },
  {
    name: "Lounge Collection",
    icon: <Home className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-500",
    items: "120+ Items",
  },
  {
    name: "Gift Sets",
    icon: <Gift className="w-8 h-8" />,
    color: "from-amber-500 to-orange-500",
    items: "90+ Items",
  },
];

const FeaturedCategories = () => {
  return (
    <div className="py-16 bg-gradient-to-b from-background to-muted">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Collections
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore our handpicked collections for every occasion
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="cursor-pointer"
            >
              <div
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${category.color} p-8 text-white shadow-xl hover:shadow-2xl transition-shadow`}
              >
                <div className="relative z-10">
                  <div className="mb-4">{category.icon}</div>
                  <h3 className="font-display text-2xl font-bold mb-2">
                    {category.name}
                  </h3>
                  <p className="text-white/90 text-sm">{category.items}</p>
                </div>
                <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturedCategories;
