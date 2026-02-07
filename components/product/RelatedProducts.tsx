"use client";

import { Product } from "@/types/product";
import ProductCard from "./ProductCard";
import { motion } from "framer-motion";

interface RelatedProductsProps {
    products: Product[];
    currentProductId: string;
}

export default function RelatedProducts({ products, currentProductId }: RelatedProductsProps) {
    const relatedProducts = products
        .filter((p) => p.id !== currentProductId)
        .slice(0, 4);

    if (relatedProducts.length === 0) return null;

    return (
        <section className="py-16">
            <h2 className="text-3xl font-heading font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((product, index) => (
                    <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                        <ProductCard product={product} />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
