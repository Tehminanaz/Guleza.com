"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [isWishlisted, setIsWishlisted] = useState(false);
    const hasDiscount = product.originalPrice && product.originalPrice > product.price;
    const discountPercent = hasDiscount
        ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
        : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            whileHover={{ y: -8 }}
            className="group"
        >
            <Card className="overflow-hidden border-0 shadow-sm hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-0">
                    {/* Image Container */}
                    <Link href={`/product/${product.slug}`}>
                        <div className="relative aspect-[3/4] overflow-hidden bg-secondary/20">
                            <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                            />

                            {/* Badges */}
                            <div className="absolute top-3 left-3 flex flex-col gap-2">
                                {hasDiscount && (
                                    <Badge variant="destructive" className="bg-red-600">
                                        -{discountPercent}%
                                    </Badge>
                                )}
                                {product.featured && (
                                    <Badge className="bg-primary">Featured</Badge>
                                )}
                                {product.trending && (
                                    <Badge variant="secondary">Trending</Badge>
                                )}
                            </div>

                            {/* Wishlist Button */}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute top-3 right-3 bg-white/80 hover:bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                onClick={(e) => {
                                    e.preventDefault();
                                    setIsWishlisted(!isWishlisted);
                                }}
                            >
                                <Heart
                                    className={`h-5 w-5 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-700"
                                        }`}
                                />
                            </Button>

                            {/* Quick View Overlay */}
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <Button className="w-full" size="sm">
                                    Quick View
                                </Button>
                            </div>
                        </div>
                    </Link>

                    {/* Product Info */}
                    <div className="p-4">
                        <Link href={`/product/${product.slug}`}>
                            <div className="space-y-2">
                                {/* Category */}
                                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                                    {product.category}
                                </p>

                                {/* Product Name */}
                                <h3 className="font-heading font-semibold text-base line-clamp-2 group-hover:text-primary transition-colors">
                                    {product.name}
                                </h3>

                                {/* Price */}
                                <div className="flex items-center gap-2">
                                    <span className="text-lg font-bold">${product.price}</span>
                                    {hasDiscount && (
                                        <span className="text-sm text-muted-foreground line-through">
                                            ${product.originalPrice}
                                        </span>
                                    )}
                                </div>

                                {/* Colors */}
                                <div className="flex gap-1.5 pt-1">
                                    {product.colors.slice(0, 4).map((color) => (
                                        <div
                                            key={color.name}
                                            className="h-5 w-5 rounded-full border-2 border-gray-200 cursor-pointer hover:border-gray-400 transition-colors"
                                            style={{ backgroundColor: color.hex }}
                                            title={color.name}
                                        />
                                    ))}
                                    {product.colors.length > 4 && (
                                        <div className="h-5 w-5 rounded-full border-2 border-gray-200 bg-gray-100 flex items-center justify-center text-[10px] text-gray-600">
                                            +{product.colors.length - 4}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
