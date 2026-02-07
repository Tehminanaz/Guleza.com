"use client";

import Link from "next/link";
import { ShoppingBag, Search, User, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-heading font-bold tracking-tight">LUXE</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link
                            href="/shop?category=men"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Men
                        </Link>
                        <Link
                            href="/shop?category=women"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Women
                        </Link>
                        <Link
                            href="/shop?category=kids"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            Kids
                        </Link>
                        <Link
                            href="/shop"
                            className="text-sm font-medium transition-colors hover:text-primary"
                        >
                            All Products
                        </Link>
                    </nav>

                    {/* Search Bar (Desktop) */}
                    <div className="hidden lg:flex items-center flex-1 max-w-sm mx-8">
                        <div className="relative w-full">
                            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search products..."
                                className="pl-10 w-full"
                            />
                        </div>
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center space-x-4">
                        <Button variant="ghost" size="icon" className="hidden md:flex">
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Search</span>
                        </Button>
                        <Link href="/auth/login">
                            <Button variant="ghost" size="icon">
                                <User className="h-5 w-5" />
                                <span className="sr-only">Account</span>
                            </Button>
                        </Link>
                        <Link href="/cart">
                            <Button variant="ghost" size="icon" className="relative">
                                <ShoppingBag className="h-5 w-5" />
                                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                                    3
                                </span>
                                <span className="sr-only">Shopping cart</span>
                            </Button>
                        </Link>

                        {/* Mobile Menu Button */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? (
                                <X className="h-5 w-5" />
                            ) : (
                                <Menu className="h-5 w-5" />
                            )}
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="md:hidden overflow-hidden"
                        >
                            <nav className="flex flex-col space-y-4 py-4">
                                <Link
                                    href="/shop?category=men"
                                    className="text-sm font-medium transition-colors hover:text-primary"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Men
                                </Link>
                                <Link
                                    href="/shop?category=women"
                                    className="text-sm font-medium transition-colors hover:text-primary"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Women
                                </Link>
                                <Link
                                    href="/shop?category=kids"
                                    className="text-sm font-medium transition-colors hover:text-primary"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    Kids
                                </Link>
                                <Link
                                    href="/shop"
                                    className="text-sm font-medium transition-colors hover:text-primary"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    All Products
                                </Link>
                                <div className="pt-2">
                                    <Input type="search" placeholder="Search products..." />
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );
}
