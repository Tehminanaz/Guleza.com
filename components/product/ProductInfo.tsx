"use client";

import { useState } from "react";
import { Product, Size, Color } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

interface ProductInfoProps {
    product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
    const [selectedSize, setSelectedSize] = useState<Size | null>(null);
    const [selectedColor, setSelectedColor] = useState<Color>(product.colors[0]);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount
        ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
        : 0;

    return (
        <div className="space-y-6">
            {/* Category & Badges */}
            <div className="flex items-center gap-2">
                <Badge variant="secondary" className="uppercase text-xs">
                    {product.category}
                </Badge>
                {product.featured && <Badge>Featured</Badge>}
                {product.trending && <Badge variant="outline">Trending</Badge>}
            </div>

            {/* Product Name */}
            <div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold mb-2">
                    {product.name}
                </h1>
                <p className="text-muted-foreground">{product.description}</p>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
                <span className="text-3xl font-bold">${product.price}</span>
                {hasDiscount && (
                    <>
                        <span className="text-xl text-muted-foreground line-through">
                            ${product.originalPrice}
                        </span>
                        <Badge variant="destructive" className="bg-red-600">
                            Save {discountPercent}%
                        </Badge>
                    </>
                )}
            </div>

            <Separator />

            {/* Color Selection */}
            <div>
                <label className="font-heading font-semibold mb-3 block">
                    Color: <span className="font-normal text-muted-foreground">{selectedColor.name}</span>
                </label>
                <div className="flex gap-2">
                    {product.colors.map((color) => (
                        <button
                            key={color.name}
                            onClick={() => setSelectedColor(color)}
                            className={`h-10 w-10 rounded-full border-2 transition-all hover:scale-110 ${selectedColor.name === color.name
                                    ? "border-primary ring-2 ring-primary/20 scale-110"
                                    : "border-gray-300"
                                }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                        />
                    ))}
                </div>
            </div>

            {/* Size Selection */}
            <div>
                <label className="font-heading font-semibold mb-3 block">
                    Size: {selectedSize && <span className="font-normal text-muted-foreground">{selectedSize}</span>}
                </label>
                <div className="flex gap-2 flex-wrap">
                    {product.sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`px-4 py-2 border-2 rounded-md font-medium transition-all hover:border-primary ${selectedSize === size
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-gray-300"
                                }`}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Quantity */}
            <div>
                <label className="font-heading font-semibold mb-3 block">Quantity</label>
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span className="text-lg font-semibold w-12 text-center">{quantity}</span>
                    <Button
                        variant="outline"
                        size="icon"
                        onClick={() => setQuantity(quantity + 1)}
                    >
                        <Plus className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            <Separator />

            {/* Actions */}
            <div className="flex gap-3">
                <Button
                    size="lg"
                    className="flex-1"
                    disabled={!selectedSize}
                    onClick={() => {
                        // Add to cart logic (UI only for now)
                        alert(`Added ${quantity} x ${product.name} (${selectedSize}, ${selectedColor.name}) to cart!`);
                    }}
                >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Add to Cart
                </Button>
                <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setIsWishlisted(!isWishlisted)}
                >
                    <Heart
                        className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : ""
                            }`}
                    />
                </Button>
            </div>

            {!selectedSize && (
                <p className="text-sm text-muted-foreground">Please select a size</p>
            )}

            {/* Stock Status */}
            <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full ${product.inStock ? "bg-green-500" : "bg-red-500"}`} />
                <span className="text-sm">
                    {product.inStock ? "In Stock" : "Out of Stock"}
                </span>
            </div>
        </div>
    );
}
