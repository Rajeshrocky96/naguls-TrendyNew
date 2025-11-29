import { motion } from "framer-motion";

const themes = [
  { name: "Star Wars", color: "#000000" },
  { name: "Disney", color: "#0066CC" },
  { name: "Captain America", color: "#003F87" },
  { name: "Harry Potter", color: "#740001" },
  { name: "Deadpool", color: "#C1272D" },
  { name: "DC", color: "#0476F2" },
];

const ShopForSection = () => {
  return (
    <div className="py-12 bg-muted">
      <div className="container mx-auto px-4">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-8 text-foreground">
          Shop By Theme
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {themes.map((theme, index) => (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="cursor-pointer"
            >
              <div
                className="rounded-2xl p-8 text-center shadow-lg hover:shadow-xl transition-all"
                style={{
                  background: `linear-gradient(135deg, ${theme.color}dd, ${theme.color})`,
                }}
              >
                <h3 className="font-display text-lg font-bold text-white">
                  {theme.name}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopForSection;
