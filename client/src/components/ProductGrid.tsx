import { useState, useMemo } from "react";
import { Card, Button, Select } from "antd";
import { HeartOutlined, ShoppingCartOutlined, FilterOutlined } from "@ant-design/icons";
import { motion, AnimatePresence } from "framer-motion";
import { products, priceRanges } from "@/data/products";
import FilterSidebar from "./FilterSidebar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { useNavigate } from "react-router-dom";
import { useShop } from "@/context/ShopContext";

const ProductGrid = () => {
  const { addToCart, addToWishlist } = useShop();
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    addToCart(product, product.sizes[0]); // Default to first size for now
  };

  const handleAddToWishlist = (e: React.MouseEvent, product: any) => {
    e.stopPropagation();
    addToWishlist(product);
  };

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedPriceRanges, setSelectedPriceRanges] = useState<string[]>([]);
  const [selectedThemes, setSelectedThemes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("newest");

  const handleFilterChange = (type: string, value: string) => {
    switch (type) {
      case "category":
        setSelectedCategories(prev =>
          prev.includes(value) ? prev.filter(c => c !== value) : [...prev, value]
        );
        break;
      case "size":
        setSelectedSizes(prev =>
          prev.includes(value) ? prev.filter(s => s !== value) : [...prev, value]
        );
        break;
      case "price":
        setSelectedPriceRanges(prev =>
          prev.includes(value) ? prev.filter(p => p !== value) : [...prev, value]
        );
        break;
      case "theme":
        setSelectedThemes(prev =>
          prev.includes(value) ? prev.filter(t => t !== value) : [...prev, value]
        );
        break;
    }
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedPriceRanges([]);
    setSelectedThemes([]);
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Category Filter
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.category)) {
        return false;
      }

      // Size Filter
      if (selectedSizes.length > 0 && !product.sizes.some(s => selectedSizes.includes(s))) {
        return false;
      }

      // Theme Filter
      if (selectedThemes.length > 0 && !selectedThemes.includes(product.theme)) {
        return false;
      }

      // Price Filter
      if (selectedPriceRanges.length > 0) {
        const matchesPrice = selectedPriceRanges.some(rangeLabel => {
          const range = priceRanges.find(r => r.label === rangeLabel);
          if (!range) return false;
          return product.price >= range.min && product.price <= range.max;
        });
        if (!matchesPrice) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "low-high") return a.price - b.price;
      if (sortBy === "high-low") return b.price - a.price;
      if (sortBy === "newest") return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      return 0;
    });
  }, [selectedCategories, selectedSizes, selectedPriceRanges, selectedThemes, sortBy]);

  return (
    <div className="bg-background min-h-screen">
      <div className="flex flex-col lg:flex-row">
        {/* Mobile Filter Button */}
        <div className="lg:hidden flex justify-between items-center p-4 border-b border-border sticky top-20 z-30 bg-background">
          <Sheet>
            <SheetTrigger asChild>
              <Button icon={<FilterOutlined />}>Filters</Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 w-[300px]">
              <FilterSidebar
                selectedCategories={selectedCategories}
                selectedSizes={selectedSizes}
                selectedPriceRanges={selectedPriceRanges}
                selectedThemes={selectedThemes}
                handleFilterChange={handleFilterChange}
                clearFilters={clearFilters}
                className="border-none"
              />
            </SheetContent>
          </Sheet>

          <Select
            defaultValue="newest"
            style={{ width: 160 }}
            onChange={setSortBy}
            options={[
              { value: 'newest', label: 'New Arrival' },
              { value: 'low-high', label: 'Price: Low to High' },
              { value: 'high-low', label: 'Price: High to Low' },
            ]}
          />
        </div>

        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0 sticky top-[9.5rem] h-[calc(100vh-9.5rem)] overflow-hidden border-r border-border bg-card/30">
          <FilterSidebar
            selectedCategories={selectedCategories}
            selectedSizes={selectedSizes}
            selectedPriceRanges={selectedPriceRanges}
            selectedThemes={selectedThemes}
            handleFilterChange={handleFilterChange}
            clearFilters={clearFilters}
            className="h-full border-none"
          />
        </div>

        {/* Product Grid */}
        <div className="flex-1 p-6 lg:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-3xl font-bold text-foreground">
              Trending Products
            </h2>
            <div className="flex items-center gap-4">
              <p className="text-muted-foreground hidden md:block">
                Showing {filteredProducts.length} items
              </p>
              <div className="hidden lg:block">
                <Select
                  defaultValue="newest"
                  style={{ width: 180 }}
                  onChange={setSortBy}
                  options={[
                    { value: 'newest', label: 'New Arrival' },
                    { value: 'low-high', label: 'Price: Low to High' },
                    { value: 'high-low', label: 'Price: High to Low' },
                  ]}
                />
              </div>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No products found matching your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
              <AnimatePresence>
                {filteredProducts.map((product, index) => (
                  <motion.div
                    layout
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card
                      hoverable
                      className="rounded-xl overflow-hidden border-border group h-full flex flex-col"
                      cover={
                        <div className="relative overflow-hidden aspect-[3/4]">
                          <img
                            alt={product.name}
                            src={product.image}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          />
                          {product.badge && (
                            <div className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                              {product.badge}
                            </div>
                          )}
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={(e) => handleAddToWishlist(e, product)}
                            className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow-md hover:bg-white"
                          >
                            <HeartOutlined className="text-lg text-primary" />
                          </motion.button>
                        </div>
                      }
                    >
                      <div className="space-y-2">
                        <h3 className="font-semibold text-foreground truncate text-base">
                          {product.name}
                        </h3>
                        <div className="flex justify-between items-center">
                          <p className="text-lg font-bold text-primary">
                            ₹{product.price}
                          </p>
                          <div className="text-xs text-muted-foreground">
                            {product.sizes.join(", ")}
                          </div>
                        </div>
                        <Button
                          type="primary"
                          icon={<ShoppingCartOutlined />}
                          className="w-full rounded-lg bg-primary hover:bg-primary-dark mt-2"
                          onClick={(e) => handleAddToCart(e, product)}
                        >
                          Add to Cart
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>

  );
};

export default ProductGrid;
