"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetFooter,
  SheetClose,
} from '@/components/ui/sheet';
import { useCart } from '@/hooks/use-cart';
import { placeholderImages } from '@/lib/placeholder-images';
import { ScrollArea } from '../ui/scroll-area';

export function CartSheet() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();

  return (
    <SheetContent className="flex flex-col w-full sm:max-w-md">
      <SheetHeader className="pr-10">
        <SheetTitle>Shopping Cart</SheetTitle>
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
                const image = placeholderImages.find(p => p.id === product.images[0]);
                return (
                  <div key={product.id} className="flex items-center gap-4 py-4">
                    <div className="relative h-20 w-20 rounded-md overflow-hidden">
                       {image && <Image src={image.imageUrl} alt={product.name} fill className="object-cover" data-ai-hint={image.imageHint} />}
                    </div>
                    <div className="flex-1">
                      <Link href={`/products/${product.slug}`} className="font-medium hover:underline">{product.name}</Link>
                      <p className="text-sm text-muted-foreground">${product.price.toFixed(2)}</p>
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
                <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${totalPrice.toFixed(2)}</span>
                </div>
                <Button className="w-full" size="lg">Proceed to Checkout</Button>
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
