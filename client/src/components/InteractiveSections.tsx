import { motion } from "framer-motion";
import { ArrowRightOutlined } from "@ant-design/icons";
import { Button } from "antd";

const sections = [
    {
        title: "New Arrivals",
        description: "Discover the latest trends",
        image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80",
        color: "from-pink-500/80 to-purple-600/80",
        link: "/new-arrivals",
    },
    {
        title: "Festive Wear",
        description: "Celebrate in style",
        image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800&q=80",
        color: "from-orange-500/80 to-red-600/80",
        link: "/festive-wear",
    },
    {
        title: "Gift Sets",
        description: "Perfect for loved ones",
        image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&q=80",
        color: "from-blue-500/80 to-indigo-600/80",
        link: "/gift-sets",
    },
    {
        title: "Lounge Collection",
        description: "Comfort meets fashion",
        image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
        color: "from-emerald-500/80 to-teal-600/80",
        link: "/lounge-collection",
    },
];

const InteractiveSections = () => {
    return (
        <div className="py-16 bg-background">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {sections.map((section, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-[400px] rounded-2xl overflow-hidden cursor-pointer shadow-lg"
                        >
                            {/* Background Image */}
                            <img
                                src={section.image}
                                alt={section.title}
                                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />

                            {/* Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-t ${section.color} opacity-60 group-hover:opacity-80 transition-opacity duration-300`} />

                            {/* Content */}
                            <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInView={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                >
                                    <h3 className="text-2xl font-bold mb-2 font-display transform group-hover:-translate-y-2 transition-transform duration-300">
                                        {section.title}
                                    </h3>
                                    <p className="text-white/90 mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                        {section.description}
                                    </p>

                                    <Button
                                        type="default"
                                        ghost
                                        className="text-white border-white hover:text-primary hover:bg-white hover:border-white transition-all duration-300 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                                        icon={<ArrowRightOutlined />}
                                    >
                                        Explore Now
                                    </Button>
                                </motion.div>
                            </div>

                            {/* Hover Effect Overlay */}
                            <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-2xl transition-all duration-300 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default InteractiveSections;
