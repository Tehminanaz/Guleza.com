"use client";

import Image from "next/image";
import { CartItem as CartItemType } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X } from "lucide-react";
import { motion } from "framer-motion";

interface CartItemProps {
    item: CartItemType;
    onUpdateQuantity: (productId: string, quantity: number) => void;
    onRemove: (productId: string) => void;
}

export default function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="flex gap-4 py-4 border-b"
        >
            {/* Product Image */}
            <div className="relative w-24 h-32 flex-shrink-0 rounded-md overflow-hidden bg-secondary/20">
                <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                />
            </div>

            {/* Product Details */}
            <div className="flex-1 flex flex-col justify-between">
                <div>
                    <h3 className="font-heading font-semibold mb-1">{item.product.name}</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                        <p>Size: {item.selectedSize}</p>
                        <p>Color: {item.selectedColor.name}</p>
                    </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onUpdateQuantity(item.product.id, Math.max(1, item.quantity - 1))}
                    >
                        <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">{item.quantity}</span>
                    <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                    >
                        <Plus className="h-3 w-3" />
                    </Button>
                </div>
            </div>

            {/* Price & Remove */}
            <div className="flex flex-col items-end justify-between">
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => onRemove(item.product.id)}
                >
                    <X className="h-4 w-4" />
                </Button>
                <p className="font-bold text-lg">${(item.product.price * item.quantity).toFixed(2)}</p>
            </div>
        </motion.div>
    );
}
