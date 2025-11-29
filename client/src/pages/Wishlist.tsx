import { useShop } from "@/context/ShopContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { ShoppingCartOutlined, DeleteOutlined } from "@ant-design/icons";
import { Select } from "antd";
import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Wishlist = () => {
    const { wishlist, isAuthenticated, removeFromWishlist, moveToCart } = useShop();
    const navigate = useNavigate();
    const [selectedSizes, setSelectedSizes] = useState<{ [key: number]: string }>({});

    const handleMoveToCart = (product: any) => {
        const size = selectedSizes[product.id] || product.sizes[0];
        moveToCart(product, size);
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex flex-col bg-background">
                <Header />
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                    <div className="max-w-md space-y-6">
                        <div className="w-24 h-24 bg-pink-50 rounded-full flex items-center justify-center mx-auto mb-6">
                            <HeartFilled className="text-4xl text-primary" />
                        </div>
                        <h2 className="text-2xl font-bold text-foreground">
                            Your wishlist is lonely and looking for love.
                        </h2>
                        <p className="text-muted-foreground">
                            Add products to your wishlist, review them anytime and easily move them to cart.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                            <Button
                                variant="outline"
                                className="w-full sm:w-auto border-primary text-primary hover:bg-primary/5"
                                onClick={() => navigate("/")}
                            >
                                CONTINUE SHOPPING
                            </Button>
                            <Button
                                className="w-full sm:w-auto bg-primary hover:bg-primary/90"
                                onClick={() => navigate("/login")}
                            >
                                LOGIN
                            </Button>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-background">
            <Header />
            <div className="flex-1 container mx-auto px-4 py-8">
                <h1 className="text-2xl font-bold mb-6">My Wishlist ({wishlist.length})</h1>

                {wishlist.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground mb-4">Your wishlist is empty.</p>
                        <Button onClick={() => navigate("/")}>Start Shopping</Button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {wishlist.map((product) => (
                            <Card key={product.id} className="overflow-hidden group">
                                <div className="relative aspect-[3/4]">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        onClick={() => removeFromWishlist(product.id)}
                                        className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors text-red-500"
                                    >
                                        <DeleteOutlined />
                                    </button>
                                </div>
                                <div className="p-4 space-y-3">
                                    <h3 className="font-semibold truncate">{product.name}</h3>
                                    <p className="text-lg font-bold text-primary">₹{product.price}</p>

                                    <div className="space-y-2">
                                        <label className="text-xs text-muted-foreground">Select Size:</label>
                                        <Select
                                            className="w-full"
                                            placeholder="Select Size"
                                            defaultValue={product.sizes[0]}
                                            onChange={(value) => setSelectedSizes(prev => ({ ...prev, [product.id]: value }))}
                                            options={product.sizes.map(size => ({ value: size, label: size }))}
                                        />
                                    </div>

                                    <Button
                                        className="w-full gap-2 bg-primary hover:bg-primary/90"
                                        onClick={() => handleMoveToCart(product)}
                                    >
                                        <ShoppingCartOutlined /> Move to Cart
                                    </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

// Simple Heart Icon for empty state
const HeartFilled = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 1024 1024"
        fill="currentColor"
        height="1em"
        width="1em"
        className={className}
    >
        <path d="M923 283.6a260.04 260.04 0 00-56.9-82.8 264.4 264.4 0 00-84-55.5A265.34 265.34 0 00679.7 125c-49.3 0-97.4 13.5-139.2 39-10 6.1-19.5 12.8-28.5 20.1-9-7.3-18.5-14-28.5-20.1-41.8-25.5-89.9-39-139.2-39-35.5 0-69.9 6.8-102.4 20.3-31.4 13-59.7 31.7-84 55.5a258.44 258.44 0 00-56.9 82.8c-13.9 32.3-21 66.6-21 101.9 0 33.3 6.8 68 20.3 103.3 11.3 29.5 27.5 60.1 48.2 91 32.8 48.9 77.9 99.9 133.9 151.6 92.8 85.7 184.7 144.9 188.6 147.3l23.7 15.2c10.5 6.7 24 6.7 34.5 0l23.7-15.2c3.9-2.5 95.7-61.6 188.6-147.3 56-51.7 101.1-102.7 133.9-151.6 20.7-30.9 37-61.5 48.2-91 13.5-35.3 20.3-70 20.3-103.3.1-35.3-7-69.6-20.9-101.9z" />
    </svg>
);

export default Wishlist;
