import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Input, Badge, Dropdown, MenuProps } from "antd";
import {
  SearchOutlined,
  HeartOutlined,
  ShoppingCartOutlined,
  UserOutlined,
  MenuOutlined,
  LogoutOutlined,
  EditOutlined,
  PhoneOutlined,
} from "@ant-design/icons";
import { motion } from "framer-motion";

import { useShop } from "@/context/ShopContext";

import logoImg from "@/assets/naguls-home-img.webp";

const Header = () => {
  const navigate = useNavigate();
  const { cart, wishlist, isAuthenticated, logout } = useShop();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const menuItems: MenuProps['items'] = [
    {
      key: '1',
      label: 'Edit Profile',
      icon: <EditOutlined />,
      onClick: () => navigate("/user-details"),
    },
    {
      key: '2',
      label: 'Contact Us',
      icon: <PhoneOutlined />,
      onClick: () => navigate("/contact"),
    },
    {
      type: 'divider',
    },
    {
      key: '3',
      label: 'Logout',
      icon: <LogoutOutlined />,
      danger: true,
      onClick: () => {
        logout();
        navigate("/login");
      },
    },
  ];

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Mobile Menu Icon */}
          <button className="lg:hidden text-2xl text-primary">
            <MenuOutlined />
          </button>

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-shrink-0 flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <img src={logoImg} alt="Naguls Trendy" className="w-10 h-10 object-cover rounded-full shadow-sm" />
            <h1 className="font-display text-2xl md:text-3xl font-bold text-primary">
              Naguls Trendy
            </h1>
          </motion.div>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-xl mx-8">
            <Input
              size="large"
              placeholder="Search for products..."
              prefix={<SearchOutlined className="text-primary" />}
              className="rounded-full"
            />
          </div>

          {/* Icons */}
          <div className="flex items-center gap-4 md:gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
              onClick={() => navigate("/wishlist")}
            >
              <Badge count={wishlistCount} color="#D9276D">
                <HeartOutlined className="text-2xl text-foreground hover:text-primary transition-colors" />
              </Badge>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="relative"
              onClick={() => navigate("/cart")}
            >
              <Badge count={cartCount} color="#D9276D">
                <ShoppingCartOutlined className="text-2xl text-foreground hover:text-primary transition-colors" />
              </Badge>
            </motion.button>

            {!isAuthenticated && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate("/login")}
              >
                <UserOutlined className="text-2xl text-foreground hover:text-primary transition-colors" />
              </motion.button>
            )}
            {isAuthenticated && (
              <Dropdown menu={{ items: menuItems }} placement="bottomRight" arrow>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserOutlined className="text-lg text-primary" />
                  </div>
                </motion.button>
              </Dropdown>
            )}
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <Input
            size="large"
            placeholder="Search..."
            prefix={<SearchOutlined className="text-primary" />}
            className="rounded-full"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
