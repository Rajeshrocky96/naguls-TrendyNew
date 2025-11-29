import { useShop } from "@/context/ShopContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { DeleteOutlined, MinusOutlined, PlusOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { categories } from "@/data/products";
import { Separator } from "@/components/ui/separator";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Cart = () => {
    const { cart, isAuthenticated, removeFromCart, updateQuantity } = useShop();
    const navigate = useNavigate();

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 1000 ? 0 : 99;
    const total = subtotal + shipping;

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex flex-col bg-background">
                <Header />
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                    <div className="max-w-2xl w-full space-y-8">
                        <div className="space-y-4">
                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <ShoppingCartOutlined className="text-4xl text-gray-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-foreground">
                                Your shopping cart is empty.
                            </h2>
                            <p className="text-muted-foreground">
                                Please add something soon, carts have feelings too.
                            </p>
                        </div>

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

                        <div className="pt-12">
                            <h3 className="text-lg font-semibold mb-6">Popular Categories</h3>
                            <div className="flex flex-wrap justify-center gap-3">
                                {categories.slice(0, 8).map((category) => (
                                    <Button
                                        key={category}
                                        variant="secondary"
                                        className="rounded-full hover:bg-primary hover:text-white transition-colors"
                                        onClick={() => navigate("/")}
                                    >
                                        {category}
                                    </Button>
                                ))}
                            </div>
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
                {/* Stepper */}
                {/* Stepper */}
                <Card className="mb-8 p-6">
                    <div className="flex justify-center items-center text-sm font-medium tracking-wider">
                        <div className="flex items-center text-primary font-bold">
                            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center mr-3 text-sm shadow-md">1</span>
                            MY BAG
                        </div>
                        <div className="w-12 sm:w-24 h-[2px] bg-border mx-2 sm:mx-6"></div>
                        <div className="flex items-center text-muted-foreground">
                            <span className="w-8 h-8 rounded-full border-2 border-muted flex items-center justify-center mr-3 text-sm">2</span>
                            ADDRESS
                        </div>
                        <div className="w-12 sm:w-24 h-[2px] bg-border mx-2 sm:mx-6"></div>
                        <div className="flex items-center text-muted-foreground">
                            <span className="w-8 h-8 rounded-full border-2 border-muted flex items-center justify-center mr-3 text-sm">3</span>
                            PAYMENT
                        </div>
                    </div>
                </Card>

                {cart.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground mb-4">Your cart is empty.</p>
                        <Button onClick={() => navigate("/")}>Start Shopping</Button>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-8">
                        {/* Cart Items */}
                        <div className="flex-1 space-y-4">
                            {cart.map((item) => (
                                <Card key={`${item.id}-${item.selectedSize}`} className="p-4 flex gap-4">
                                    <div className="w-24 h-32 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="font-semibold">{item.name}</h3>
                                                <p className="text-sm text-muted-foreground">Size: {item.selectedSize}</p>
                                                <p className="text-sm text-muted-foreground">Category: {item.category}</p>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id, item.selectedSize)}
                                                className="text-muted-foreground hover:text-red-500 transition-colors"
                                            >
                                                <DeleteOutlined />
                                            </button>
                                        </div>

                                        <div className="flex justify-between items-end">
                                            <div className="flex items-center border rounded-md">
                                                <button
                                                    className="px-3 py-1 hover:bg-gray-100 transition-colors"
                                                    onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                >
                                                    <MinusOutlined className="text-xs" />
                                                </button>
                                                <span className="px-3 py-1 text-sm font-medium border-x min-w-[3rem] text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    className="px-3 py-1 hover:bg-gray-100 transition-colors"
                                                    onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                                                >
                                                    <PlusOutlined className="text-xs" />
                                                </button>
                                            </div>
                                            <p className="font-bold text-lg">₹{item.price * item.quantity}</p>
                                        </div>
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="w-full lg:w-96">
                            <Card className="p-6 sticky top-24">
                                <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>₹{subtotal}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Shipping</span>
                                        <span>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
                                    </div>
                                    <Separator />
                                    <div className="flex justify-between font-bold text-base">
                                        <span>Total</span>
                                        <span>₹{total}</span>
                                    </div>
                                </div>
                                <Button className="w-full mt-6 bg-primary hover:bg-primary/90" size="lg">
                                    Buy / Checkout
                                </Button>
                            </Card>
                        </div>
                    </div>
                )}
            </div>
            <Footer />
        </div>
    );
};

export default Cart;
