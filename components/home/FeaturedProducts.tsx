"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/product/ProductCard";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface FeaturedProductsProps {
    products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-heading font-bold mb-4">Featured Products</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Handpicked selections from our latest collection
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {products.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <ProductCard product={product} />
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="text-center"
                >
                    <Link href="/shop">
                        <Button size="lg" variant="outline" className="min-w-[200px]">
                            View All Products
                        </Button>
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
