import { motion } from "framer-motion";
import { Tag, Percent, Gift } from "lucide-react";

const offers = [
  {
    icon: <Tag className="w-6 h-6" />,
    title: "50% Clearance Sale",
    description: "Limited time offer on selected items",
    color: "bg-rose-500",
  },
  {
    icon: <Percent className="w-6 h-6" />,
    title: "Buy 2 Get 1 Free",
    description: "On all lounge wear collections",
    color: "bg-emerald-500",
  },
  {
    icon: <Gift className="w-6 h-6" />,
    title: "Free Gift Wrapping",
    description: "On orders above ₹1,999",
    color: "bg-blue-500",
  },
];

const OffersSection = () => {
  return (
    <div className="py-12 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offers.map((offer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="bg-card rounded-xl p-6 shadow-lg hover:shadow-xl transition-all border border-border"
            >
              <div className="flex items-start gap-4">
                <div className={`${offer.color} p-3 rounded-lg text-white`}>
                  {offer.icon}
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-foreground mb-1">
                    {offer.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {offer.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OffersSection;
