"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const categories = [
    {
        name: "Men",
        href: "/shop?category=men",
        image: "/images/categories/men.jpg",
        description: "Sophisticated styles for the modern gentleman",
    },
    {
        name: "Women",
        href: "/shop?category=women",
        image: "/images/categories/women.jpg",
        description: "Elegant fashion for every occasion",
    },
    {
        name: "Kids",
        href: "/shop?category=kids",
        image: "/images/categories/kids.jpg",
        description: "Comfortable and stylish for little ones",
    },
];

export default function CategorySection() {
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
                    <h2 className="text-4xl font-heading font-bold mb-4">Shop by Category</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Discover our curated collections for every style
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Link href={category.href}>
                                <div className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary/20">
                                    <Image
                                        src={category.image}
                                        alt={category.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                    {/* Content */}
                                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                        <h3 className="text-3xl font-heading font-bold mb-2">{category.name}</h3>
                                        <p className="text-sm text-white/90 mb-4">{category.description}</p>
                                        <Button
                                            variant="secondary"
                                            className="group-hover:translate-x-1 transition-transform"
                                        >
                                            Shop Now
                                            <ArrowRight className="ml-2 h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
