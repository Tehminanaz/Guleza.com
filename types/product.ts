export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    originalPrice?: number;
    images: string[];
    category: Category;
    sizes: Size[];
    colors: Color[];
    inStock: boolean;
    featured?: boolean;
    trending?: boolean;
}

export type Category = "men" | "women" | "kids";

export type Size = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export interface Color {
    name: string;
    hex: string;
}

export interface CartItem {
    product: Product;
    quantity: number;
    selectedSize: Size;
    selectedColor: Color;
}

export interface FilterOptions {
    categories: Category[];
    priceRange: [number, number];
    sizes: Size[];
    colors: string[];
}

export type SortOption = "newest" | "popular" | "price-low" | "price-high";
