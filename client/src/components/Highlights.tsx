import { DollarOutlined, SafetyOutlined, RocketOutlined } from "@ant-design/icons";
import { motion } from "framer-motion";

const highlights = [
  {
    icon: <DollarOutlined className="text-4xl" />,
    title: "Cash on Delivery",
    description: "Pay when you receive",
  },
  {
    icon: <SafetyOutlined className="text-4xl" />,
    title: "30-Day Returns",
    description: "Easy return policy",
  },
  {
    icon: <RocketOutlined className="text-4xl" />,
    title: "Fast Delivery",
    description: "Quick & secure shipping",
  },
];

const Highlights = () => {
  return (
    <div className="py-12 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="flex flex-col items-center">
                <div className="mb-4 text-primary">{item.icon}</div>
                <h3 className="font-display text-xl font-bold mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Highlights;
