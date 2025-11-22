"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { ScrollArea } from '../ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '../ui/separator';

export function CartSheet() {
  const { cartItems, updateQuantity, removeFromCart, subtotal, deliveryCharge, totalPrice, clearCart, cartCount, isOfferActive } = useCart();
  const { toast } = useToast();

  const handleCheckout = () => {
    if (isOfferActive && cartCount < 2) {
      toast({
        variant: "destructive",
        title: "Offer requires 2 items",
        description: "You need to add at least 2 products to your cart to avail this offer.",
      });
      return;
    }

    const productsList = cartItems.map(item => 
      `- ${item.product.name} (Code: ${item.product.id}) x ${item.quantity}`
    ).join('\n');

    const message = `Hello, I'm interested in ordering the following products:\n\n${productsList}\n\nSubtotal: PKR ${subtotal.toLocaleString()}\nDelivery: PKR ${deliveryCharge.toLocaleString()}\nTotal: PKR ${totalPrice.toLocaleString()}`;
    const whatsappUrl = `https://wa.me/923467693437?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <SheetContent className="flex flex-col w-full sm:max-w-md">
      <SheetHeader className="pr-10">
        <SheetTitle>Shopping Cart</SheetTitle>
        {isOfferActive && (
          <p className="text-sm text-primary font-medium">"Buy 2, get 1 delivery fee" offer is active!</p>
        )}
      </SheetHeader>
      
      {cartItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <ShoppingCart className="w-16 h-16 text-muted-foreground" />
          <p className="mt-4 text-lg font-medium">Your cart is empty</p>
          <p className="mt-2 text-sm text-muted-foreground">Add some beautiful jewelry to get started.</p>
           <SheetClose asChild>
            <Button asChild className="mt-6">
                <Link href="/">Continue Shopping</Link>
            </Button>
          </SheetClose>
        </div>
      ) : (
        <>
          <ScrollArea className="flex-1 -mx-6 px-6">
            <div className="divide-y divide-border">
              {cartItems.map(({ product, quantity }) => {
                const imageUrl = product.images && product.images.length > 0 ? product.images[0] : '/placeholder.svg';
                return (
                  <div key={product.id} className="flex items-center gap-4 py-4">
                    <div className="relative h-20 w-20 rounded-md overflow-hidden">
                       {imageUrl && <Image src={imageUrl} alt={product.name} fill className="object-cover" />}
                    </div>
                    <div className="flex-1">
                      <Link href={`/products/${product.slug}`} className="font-medium hover:underline">{product.name}</Link>
                      <p className="text-sm text-muted-foreground">PKR {product.price.toLocaleString()}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(product.id, quantity - 1)}>
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span>{quantity}</span>
                        <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(product.id, quantity + 1)}>
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => removeFromCart(product.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                );
              })}
            </div>
          </ScrollArea>
          <SheetFooter className="mt-auto pt-6 border-t">
            <div className="w-full space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>PKR {subtotal.toLocaleString()}</span>
                  </div>
                   <div className="flex justify-between">
                    <span>Delivery</span>
                    <span>PKR {deliveryCharge.toLocaleString()}</span>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between font-semibold text-lg">
                    <span>Grand Total</span>
                    <span>PKR {totalPrice.toLocaleString()}</span>
                </div>
                <Button className="w-full" size="lg" onClick={handleCheckout}>
                   Proceed to Checkout via WhatsApp
                </Button>
                <Button variant="outline" className="w-full" onClick={clearCart}>Clear Cart</Button>
            </div>
          </SheetFooter>
        </>
      )}
    </SheetContent>
  );
}

const ShoppingCart = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="9" cy="21" r="1" />
      <circle cx="20" cy="21" r="1" />
      <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
    </svg>
  );
