"use client";

import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartItem from "@/components/cart/CartItem";
import PriceSummary from "@/components/cart/PriceSummary";
import { CartItem as CartItemType } from "@/types/product";
import { products } from "@/lib/data/products";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { AnimatePresence } from "framer-motion";

export default function CartPage() {
    // Mock cart data (in a real app, this would come from state management)
    const [cartItems, setCartItems] = useState<CartItemType[]>([
        {
            product: products[0],
            quantity: 1,
            selectedSize: "M",
            selectedColor: products[0].colors[0],
        },
        {
            product: products[1],
            quantity: 2,
            selectedSize: "S",
            selectedColor: products[1].colors[0],
        },
        {
            product: products[3],
            quantity: 1,
            selectedSize: "L",
            selectedColor: products[3].colors[1],
        },
    ]);

    const handleUpdateQuantity = (productId: string, quantity: number) => {
        setCartItems((items) =>
            items.map((item) =>
                item.product.id === productId ? { ...item, quantity } : item
            )
        );
    };

    const handleRemove = (productId: string) => {
        setCartItems((items) => items.filter((item) => item.product.id !== productId));
    };

    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    return (
        <>
            <Header />
            <main className="min-h-screen py-12">
                <div className="container mx-auto px-4">
                    <h1 className="text-4xl font-heading font-bold mb-8">Shopping Cart</h1>

                    {cartItems.length === 0 ? (
                        // Empty Cart State
                        <div className="text-center py-16">
                            <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-4" />
                            <h2 className="text-2xl font-heading font-semibold mb-2">
                                Your cart is empty
                            </h2>
                            <p className="text-muted-foreground mb-6">
                                Add some items to get started!
                            </p>
                            <Link href="/shop">
                                <Button size="lg">Continue Shopping</Button>
                            </Link>
                        </div>
                    ) : (
                        // Cart with Items
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Cart Items */}
                            <div className="lg:col-span-2">
                                <div className="bg-white rounded-lg p-6">
                                    <h2 className="text-xl font-heading font-semibold mb-4">
                                        Cart Items ({cartItems.length})
                                    </h2>
                                    <AnimatePresence>
                                        {cartItems.map((item) => (
                                            <CartItem
                                                key={item.product.id}
                                                item={item}
                                                onUpdateQuantity={handleUpdateQuantity}
                                                onRemove={handleRemove}
                                            />
                                        ))}
                                    </AnimatePresence>
                                    <div className="mt-6">
                                        <Link href="/shop">
                                            <Button variant="outline">Continue Shopping</Button>
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Price Summary */}
                            <div className="lg:col-span-1">
                                <div className="sticky top-20">
                                    <PriceSummary subtotal={subtotal} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}
