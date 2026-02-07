"use client";

import { useState } from "react";
import { Category, Size, SortOption } from "@/types/product";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

interface FilterSidebarProps {
    onFilterChange: (filters: {
        categories: Category[];
        priceRange: [number, number];
        sizes: Size[];
    }) => void;
}

const categories: { value: Category; label: string }[] = [
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
    { value: "kids", label: "Kids" },
];

const sizes: Size[] = ["XS", "S", "M", "L", "XL", "XXL"];

export default function FilterSidebar({ onFilterChange }: FilterSidebarProps) {
    const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
    const [selectedSizes, setSelectedSizes] = useState<Size[]>([]);

    const handleCategoryChange = (category: Category, checked: boolean) => {
        const updated = checked
            ? [...selectedCategories, category]
            : selectedCategories.filter((c) => c !== category);
        setSelectedCategories(updated);
        onFilterChange({ categories: updated, priceRange, sizes: selectedSizes });
    };

    const handlePriceChange = (value: number[]) => {
        const range: [number, number] = [value[0], value[1]];
        setPriceRange(range);
        onFilterChange({ categories: selectedCategories, priceRange: range, sizes: selectedSizes });
    };

    const handleSizeChange = (size: Size, checked: boolean) => {
        const updated = checked
            ? [...selectedSizes, size]
            : selectedSizes.filter((s) => s !== size);
        setSelectedSizes(updated);
        onFilterChange({ categories: selectedCategories, priceRange, sizes: updated });
    };

    const clearFilters = () => {
        setSelectedCategories([]);
        setPriceRange([0, 500]);
        setSelectedSizes([]);
        onFilterChange({ categories: [], priceRange: [0, 500], sizes: [] });
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h3 className="font-heading font-semibold text-lg">Filters</h3>
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                </Button>
            </div>

            <Separator />

            {/* Categories */}
            <div>
                <Label className="font-heading font-semibold mb-3 block">Category</Label>
                <div className="space-y-2">
                    {categories.map((category) => (
                        <div key={category.value} className="flex items-center space-x-2">
                            <Checkbox
                                id={`category-${category.value}`}
                                checked={selectedCategories.includes(category.value)}
                                onCheckedChange={(checked) =>
                                    handleCategoryChange(category.value, checked as boolean)
                                }
                            />
                            <label
                                htmlFor={`category-${category.value}`}
                                className="text-sm cursor-pointer"
                            >
                                {category.label}
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />

            {/* Price Range */}
            <div>
                <Label className="font-heading font-semibold mb-3 block">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                </Label>
                <Slider
                    min={0}
                    max={500}
                    step={10}
                    value={priceRange}
                    onValueChange={handlePriceChange}
                    className="mt-2"
                />
            </div>

            <Separator />

            {/* Sizes */}
            <div>
                <Label className="font-heading font-semibold mb-3 block">Size</Label>
                <div className="grid grid-cols-3 gap-2">
                    {sizes.map((size) => (
                        <div key={size} className="flex items-center space-x-2">
                            <Checkbox
                                id={`size-${size}`}
                                checked={selectedSizes.includes(size)}
                                onCheckedChange={(checked) => handleSizeChange(size, checked as boolean)}
                            />
                            <label htmlFor={`size-${size}`} className="text-sm cursor-pointer">
                                {size}
                            </label>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
