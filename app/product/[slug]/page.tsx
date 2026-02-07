import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ImageGallery from "@/components/product/ImageGallery";
import ProductInfo from "@/components/product/ProductInfo";
import RelatedProducts from "@/components/product/RelatedProducts";
import { getProductBySlug, products } from "@/lib/data/products";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    // Get related products from the same category
    const relatedProducts = products.filter(
        (p) => p.category === product.category && p.id !== product.id
    );

    return (
        <>
            <Header />
            <main className="min-h-screen">
                <div className="container mx-auto px-4 py-8">
                    {/* Breadcrumb */}
                    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                        <Link href="/" className="hover:text-foreground transition-colors">
                            Home
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link href="/shop" className="hover:text-foreground transition-colors">
                            Shop
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link
                            href={`/shop?category=${product.category}`}
                            className="hover:text-foreground transition-colors capitalize"
                        >
                            {product.category}
                        </Link>
                        <ChevronRight className="h-4 w-4" />
                        <span className="text-foreground">{product.name}</span>
                    </nav>

                    {/* Product Details */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                        <ImageGallery images={product.images} productName={product.name} />
                        <ProductInfo product={product} />
                    </div>

                    {/* Related Products */}
                    <RelatedProducts products={relatedProducts} currentProductId={product.id} />
                </div>
            </main>
            <Footer />
        </>
    );
}
