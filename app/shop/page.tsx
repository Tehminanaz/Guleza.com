"use client";

import { Suspense } from "react";
import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/product/ProductCard";
import FilterSidebar from "@/components/filters/FilterSidebar";
import SortDropdown from "@/components/filters/SortDropdown";
import { products } from "@/lib/data/products";
import { Category, Size, SortOption } from "@/types/product";
import { Button } from "@/components/ui/button";
import { Filter, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category") as Category | null;

    const [filters, setFilters] = useState<{
        categories: Category[];
        priceRange: [number, number];
        sizes: Size[];
    }>({
        categories: categoryParam ? [categoryParam] : [],
        priceRange: [0, 500],
        sizes: [],
    });

    const [sortBy, setSortBy] = useState<SortOption>("newest");
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

    const filteredProducts = useMemo(() => {
        let filtered = [...products];
        if (filters.categories.length > 0) {
            filtered = filtered.filter((p) => filters.categories.includes(p.category));
        }
        filtered = filtered.filter((p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);
        if (filters.sizes.length > 0) {
            filtered = filtered.filter((p) => p.sizes.some((size) => filters.sizes.includes(size)));
        }
        switch (sortBy) {
            case "newest": filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)); break;
            case "popular": filtered.sort((a, b) => (b.trending ? 1 : 0) - (a.trending ? 1 : 0)); break;
            case "price-low": filtered.sort((a, b) => a.price - b.price); break;
            case "price-high": filtered.sort((a, b) => b.price - a.price); break;
        }
        return filtered;
    }, [filters, sortBy]);

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="container mx-auto px-4 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-heading font-bold mb-2">{categoryParam ? `${categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)}'s Fashion` : "All Products"}</h1>
                        <p className="text-muted-foreground">Showing {filteredProducts.length} products</p>
                    </div>
                    <div className="flex gap-8">
                        <aside className="hidden lg:block w-64 flex-shrink-0"><div className="sticky top-20"><FilterSidebar onFilterChange={setFilters} /></div></aside>
                        <div className="flex-1">
                            <div className="flex items-center justify-between mb-6">
                                <Button variant="outline" className="lg:hidden" onClick={() => setMobileFiltersOpen(true)}><Filter className="h-4 w-4 mr-2" />Filters</Button>
                                <div className="ml-auto"><SortDropdown onSortChange={setSortBy} /></div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                {filteredProducts.map((product, index) => (<motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.05 }}><ProductCard product={product} /></motion.div>))}
                            </div>
                            {filteredProducts.length === 0 && (<div className="text-center py-16"><p className="text-muted-foreground text-lg mb-4">No products found matching your filters</p><Button variant="outline" onClick={() => setFilters({ categories: [], priceRange: [0, 500], sizes: [] })}>Clear Filters</Button></div>)}
                        </div>
                    </div>
                </div>
                <AnimatePresence>
                    {mobileFiltersOpen && (<><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileFiltersOpen(false)} /><motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 25 }} className="fixed left-0 top-0 bottom-0 w-80 bg-background z-50 p-6 overflow-y-auto lg:hidden"><div className="flex items-center justify-between mb-6"><h2 className="text-xl font-heading font-bold">Filters</h2><Button variant="ghost" size="icon" onClick={() => setMobileFiltersOpen(false)}><X className="h-5 w-5" /></Button></div><FilterSidebar onFilterChange={setFilters} /></motion.div></>)}
                </AnimatePresence>
            </main>
            <Footer />
        </>
    );
}

export default function ShopPage() {
    return (<Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}><ShopContent /></Suspense>);
}
