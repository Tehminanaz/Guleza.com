import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";

interface PriceSummaryProps {
    subtotal: number;
}

export default function PriceSummary({ subtotal }: PriceSummaryProps) {
    const shipping = subtotal > 100 ? 0 : 10;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    return (
        <div className="bg-secondary/30 rounded-lg p-6 space-y-4">
            <h2 className="text-xl font-heading font-bold">Order Summary</h2>

            <div className="space-y-2">
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="font-medium">
                        {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                    </span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (10%)</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
            </div>

            <Separator />

            <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
            </div>

            {subtotal < 100 && (
                <p className="text-xs text-muted-foreground">
                    Add ${(100 - subtotal).toFixed(2)} more for free shipping!
                </p>
            )}

            <div className="space-y-2">
                <Input placeholder="Promo code" />
                <Button variant="outline" className="w-full">
                    Apply Code
                </Button>
            </div>

            <Button size="lg" className="w-full">
                Proceed to Checkout
            </Button>

            <p className="text-xs text-center text-muted-foreground">
                Taxes and shipping calculated at checkout
            </p>
        </div>
    );
}
