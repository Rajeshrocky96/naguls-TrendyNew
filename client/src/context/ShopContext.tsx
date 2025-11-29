import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/data/products";
import { toast } from "sonner";

interface CartItem extends Product {
    quantity: number;
    selectedSize: string;
}

export interface User {
    username: string;
    password?: string;
    firstName: string;
    lastName?: string;
    email: string;
    mobile: string;
    category: string;
}

interface ShopContextType {
    cart: CartItem[];
    wishlist: Product[];
    user: User | null;
    addToCart: (product: Product, size: string) => void;
    removeFromCart: (productId: number, size: string) => void;
    updateQuantity: (productId: number, size: string, quantity: number) => void;
    addToWishlist: (product: Product) => void;
    removeFromWishlist: (productId: number) => void;
    moveToCart: (product: Product, size: string) => void;
    isAuthenticated: boolean;
    login: (username: string, password: string) => boolean;
    register: (userData: User) => boolean;
    updateProfile: (userData: Partial<User>) => void;
    logout: () => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

// Mock Database
const MOCK_USERS: User[] = [
    {
        username: "user1",
        password: "123",
        firstName: "User",
        lastName: "One",
        email: "user1@example.com",
        mobile: "9876543210",
        category: "women",
    },
    {
        username: "john_doe",
        password: "password123",
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        mobile: "9123456789",
        category: "men",
    },
];

export const ShopProvider = ({ children }: { children: ReactNode }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<Product[]>([]);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const [registeredUsers, setRegisteredUsers] = useState<User[]>(MOCK_USERS);

    useEffect(() => {
        // Load auth state from local storage
        const storedUser = localStorage.getItem("currentUser");
        if (storedUser) {
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            setIsAuthenticated(true);
            loadUserData(parsedUser.username);
        }

        // Load registered users from local storage
        const storedUsers = localStorage.getItem("registeredUsers");
        if (storedUsers) {
            setRegisteredUsers(JSON.parse(storedUsers));
        } else {
            localStorage.setItem("registeredUsers", JSON.stringify(MOCK_USERS));
        }
    }, []);

    const loadUserData = (username: string) => {
        const storedCart = localStorage.getItem(`cart_${username}`);
        const storedWishlist = localStorage.getItem(`wishlist_${username}`);

        if (storedCart) setCart(JSON.parse(storedCart));
        else setCart([]);

        if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
        else setWishlist([]);
    };

    const saveUserData = (username: string, newCart: CartItem[], newWishlist: Product[]) => {
        localStorage.setItem(`cart_${username}`, JSON.stringify(newCart));
        localStorage.setItem(`wishlist_${username}`, JSON.stringify(newWishlist));
    };

    const login = (username: string, password: string) => {
        const foundUser = registeredUsers.find(
            (u) => (u.username === username || u.email === username || u.mobile === username) && u.password === password
        );

        if (foundUser) {
            setUser(foundUser);
            setIsAuthenticated(true);
            localStorage.setItem("currentUser", JSON.stringify(foundUser));
            loadUserData(foundUser.username);
            toast.success(`Welcome back, ${foundUser.firstName}!`);
            return true;
        } else {
            toast.error("Invalid username or password");
            return false;
        }
    };

    const register = (userData: User) => {
        const existingUser = registeredUsers.find(
            (u) => u.username === userData.username || u.email === userData.email
        );

        if (existingUser) {
            toast.error("Username or Email already exists");
            return false;
        }

        const newUser = { ...userData };
        const updatedUsers = [...registeredUsers, newUser];
        setRegisteredUsers(updatedUsers);
        localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));

        // Auto login after register
        setUser(newUser);
        setIsAuthenticated(true);
        localStorage.setItem("currentUser", JSON.stringify(newUser));

        // Initialize empty data for new user
        setCart([]);
        setWishlist([]);
        saveUserData(newUser.username, [], []);

        toast.success("Account created successfully!");
        return true;
    };

    const updateProfile = (userData: Partial<User>) => {
        if (!user) return;

        const updatedUser = { ...user, ...userData };
        setUser(updatedUser);
        localStorage.setItem("currentUser", JSON.stringify(updatedUser));

        const updatedUsers = registeredUsers.map(u => u.username === user.username ? updatedUser : u);
        setRegisteredUsers(updatedUsers);
        localStorage.setItem("registeredUsers", JSON.stringify(updatedUsers));

        toast.success("Profile updated successfully");
    };

    const logout = () => {
        localStorage.removeItem("currentUser");
        setIsAuthenticated(false);
        setUser(null);
        setCart([]);
        setWishlist([]);
        toast.success("Logged out successfully");
    };

    const addToCart = (product: Product, size: string) => {
        setCart((prev) => {
            let newCart;
            const existingItem = prev.find(
                (item) => item.id === product.id && item.selectedSize === size
            );
            if (existingItem) {
                toast.success("Item quantity updated in cart");
                newCart = prev.map((item) =>
                    item.id === product.id && item.selectedSize === size
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            } else {
                toast.success("Item added to cart");
                newCart = [...prev, { ...product, quantity: 1, selectedSize: size }];
            }
            if (user) saveUserData(user.username, newCart, wishlist);
            return newCart;
        });
    };

    const removeFromCart = (productId: number, size: string) => {
        setCart((prev) => {
            const newCart = prev.filter((item) => !(item.id === productId && item.selectedSize === size));
            if (user) saveUserData(user.username, newCart, wishlist);
            return newCart;
        });
        toast.success("Item removed from cart");
    };

    const updateQuantity = (productId: number, size: string, quantity: number) => {
        if (quantity < 1) return;
        setCart((prev) => {
            const newCart = prev.map((item) =>
                item.id === productId && item.selectedSize === size
                    ? { ...item, quantity }
                    : item
            );
            if (user) saveUserData(user.username, newCart, wishlist);
            return newCart;
        });
    };

    const addToWishlist = (product: Product) => {
        setWishlist((prev) => {
            if (prev.some((item) => item.id === product.id)) {
                toast.info("Item already in wishlist");
                return prev;
            }
            toast.success("Item added to wishlist");
            const newWishlist = [...prev, product];
            if (user) saveUserData(user.username, cart, newWishlist);
            return newWishlist;
        });
    };

    const removeFromWishlist = (productId: number) => {
        setWishlist((prev) => {
            const newWishlist = prev.filter((item) => item.id !== productId);
            if (user) saveUserData(user.username, cart, newWishlist);
            return newWishlist;
        });
        toast.success("Item removed from wishlist");
    };

    const moveToCart = (product: Product, size: string) => {
        addToCart(product, size);
        removeFromWishlist(product.id);
    };

    return (
        <ShopContext.Provider
            value={{
                cart,
                wishlist,
                user,
                addToCart,
                removeFromCart,
                updateQuantity,
                addToWishlist,
                removeFromWishlist,
                moveToCart,
                isAuthenticated,
                login,
                register,
                updateProfile,
                logout,
            }}
        >
            {children}
        </ShopContext.Provider>
    );
};

export const useShop = () => {
    const context = useContext(ShopContext);
    if (context === undefined) {
        throw new Error("useShop must be used within a ShopProvider");
    }
    return context;
};
