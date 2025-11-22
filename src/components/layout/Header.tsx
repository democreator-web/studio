'use client';

import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { Menu, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import React, { useState } from 'react';
import { CartIcon } from '../cart/CartIcon';
import { useCart } from '@/hooks/use-cart';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/bracelets', label: 'Bracelets' },
  { href: '/watches', label: 'Watches' },
  { href: '/necklace', label: 'Necklace' },
];

export function OfferBanner() {
  const { setOfferActive } = useCart();
  return (
    <div className="bg-primary text-primary-foreground text-center p-2 text-sm">
      <Link href="/#products" onClick={() => setOfferActive(true)} className="hover:underline">
        Buy 2 or more products &amp; pay delivery for one!
      </Link>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 gap-4">
        <div className="flex items-center gap-1 md:gap-6">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-xs">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <Link
                    href="/"
                    className="text-xl font-bold font-headline text-primary"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Creation Vista
                  </Link>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="h-6 w-6" />
                    <span className="sr-only">Close menu</span>
                  </Button>
                </div>
                <nav className="flex flex-col gap-4 p-4 text-lg font-medium">
                  {navLinks.map(({ href, label }) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`transition-colors hover:text-primary ${
                        pathname === href ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {label}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
           <Link
            href="/"
            className="text-xl font-bold font-headline text-primary sm:block"
          >
            Creation Vista
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className={`transition-colors hover:text-primary ${
                  pathname === href ? 'text-primary' : 'text-foreground/60'
                }`}
              >
                {label}
              </Link>
            ))}
        </nav>
        
        <div className="flex-1 flex justify-end items-center gap-2">
           <div className="w-full max-w-xs hidden sm:block">
             <SearchForm />
           </div>
           <CartIcon />
        </div>
      </div>
       <div className="sm:hidden p-2 border-t">
          <SearchForm />
        </div>
    </header>
  );
}

function SearchForm({ onSearch }: { onSearch?: () => void }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('query') || '');

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?query=${encodeURIComponent(query)}`);
      if (onSearch) onSearch();
    }
  };

  return (
    <form onSubmit={handleSearch} className="relative">
      <Input
        type="search"
        placeholder="Search products..."
        className="w-full pr-10"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <Button
        type="submit"
        variant="ghost"
        size="icon"
        className="absolute right-0 top-0 h-full"
        aria-label="Search"
      >
        <Search className="h-4 w-4" />
      </Button>
    </form>
  );
}
