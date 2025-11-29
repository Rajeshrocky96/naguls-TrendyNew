import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { categories, sizes, priceRanges, themes } from "@/data/products";
import { cn } from "@/lib/utils";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface FilterSidebarProps {
    selectedCategories: string[];
    selectedSizes: string[];
    selectedPriceRanges: string[];
    selectedThemes: string[];
    handleFilterChange: (type: string, value: string) => void;
    clearFilters: () => void;
    className?: string;
}

const FilterSidebar = ({
    selectedCategories,
    selectedSizes,
    selectedPriceRanges,
    selectedThemes,
    handleFilterChange,
    clearFilters,
    className,
}: FilterSidebarProps) => {
    return (
        <div className={cn("flex flex-col h-full bg-card border-r border-border", className)}>
            {/* Header */}
            <div className="p-4 border-b border-border flex justify-between items-center bg-card sticky top-0 z-10">
                <h2 className="font-display font-semibold text-lg tracking-tight text-foreground">Filters</h2>
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    className="h-8 px-2 text-xs font-medium text-muted-foreground hover:text-primary transition-colors uppercase tracking-wide"
                >
                    Clear All
                </Button>
            </div>

            {/* Scrollable Content */}
            <ScrollArea className="flex-1 w-full">
                <div className="p-4">
                    <Accordion
                        type="multiple"
                        defaultValue={["categories", "size", "price", "themes"]}
                        className="w-full space-y-2"
                    >
                        {/* Categories */}
                        <AccordionItem value="categories" className="border-none">
                            <AccordionTrigger className="py-3 text-base font-semibold hover:no-underline hover:text-primary">
                                Categories
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2 pt-1">
                                    {categories.map((category) => (
                                        <div
                                            key={category}
                                            className="flex items-center space-x-3 group cursor-pointer py-1"
                                            onClick={() => handleFilterChange("category", category)}
                                        >
                                            <Checkbox
                                                id={`cat-${category}`}
                                                checked={selectedCategories.includes(category)}
                                                onCheckedChange={() => handleFilterChange("category", category)}
                                                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                            />
                                            <Label
                                                htmlFor={`cat-${category}`}
                                                className="text-sm text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer font-normal"
                                            >
                                                {category}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Sizes */}
                        <AccordionItem value="size" className="border-none">
                            <AccordionTrigger className="py-3 text-base font-semibold hover:no-underline hover:text-primary">
                                Size
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="grid grid-cols-4 gap-2 pt-1">
                                    {sizes.map((size) => (
                                        <div
                                            key={size}
                                            onClick={() => handleFilterChange("size", size)}
                                            className={cn(
                                                "cursor-pointer h-9 flex items-center justify-center rounded-md text-sm font-medium transition-all duration-200 border",
                                                selectedSizes.includes(size)
                                                    ? "bg-primary text-primary-foreground border-primary shadow-sm"
                                                    : "bg-background text-muted-foreground border-input hover:border-primary/50 hover:text-foreground"
                                            )}
                                        >
                                            {size}
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Prices */}
                        <AccordionItem value="price" className="border-none">
                            <AccordionTrigger className="py-3 text-base font-semibold hover:no-underline hover:text-primary">
                                Price Range
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2 pt-1">
                                    {priceRanges.map((range) => (
                                        <div
                                            key={range.label}
                                            className="flex items-center space-x-3 group cursor-pointer py-1"
                                            onClick={() => handleFilterChange("price", range.label)}
                                        >
                                            <Checkbox
                                                id={`price-${range.label}`}
                                                checked={selectedPriceRanges.includes(range.label)}
                                                onCheckedChange={() => handleFilterChange("price", range.label)}
                                                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                            />
                                            <Label
                                                htmlFor={`price-${range.label}`}
                                                className="text-sm text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer font-normal"
                                            >
                                                {range.label}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>

                        {/* Themes */}
                        <AccordionItem value="themes" className="border-none">
                            <AccordionTrigger className="py-3 text-base font-semibold hover:no-underline hover:text-primary">
                                Themes
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="space-y-2 pt-1">
                                    {themes.map((theme) => (
                                        <div
                                            key={theme}
                                            className="flex items-center space-x-3 group cursor-pointer py-1"
                                            onClick={() => handleFilterChange("theme", theme)}
                                        >
                                            <Checkbox
                                                id={`theme-${theme}`}
                                                checked={selectedThemes.includes(theme)}
                                                onCheckedChange={() => handleFilterChange("theme", theme)}
                                                className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                            />
                                            <Label
                                                htmlFor={`theme-${theme}`}
                                                className="text-sm text-muted-foreground group-hover:text-foreground transition-colors cursor-pointer font-normal"
                                            >
                                                {theme}
                                            </Label>
                                        </div>
                                    ))}
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </ScrollArea>
        </div>
    );
};

export default FilterSidebar;
