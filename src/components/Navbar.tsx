import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { KhatiGheeLogo } from './BrandArt';
import { toBanglaDigits } from '../utils/pricing';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onScrollToOrder: () => void;
}

const NAV_LINKS = [
  { href: '#products', label: 'আমাদের ঘি' },
  { href: '#origin', label: 'কেন খাঁটিঘি' },
  { href: '#reviews', label: 'গ্রাহকদের মতামত' },
] as const;

export function Navbar({ cartCount, onOpenCart, onScrollToOrder }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#193B2B]/12 bg-[#FAF6ED]/96 backdrop-blur-xs">
      <div className="mx-auto flex h-[60px] md:h-[72px] max-w-[1280px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="#top"
          aria-label="KhatiGhee হোম"
          className="whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-4"
        >
          <KhatiGheeLogo tone="dark" compact />
        </a>

        {/* Zone 2: Primary Navigation */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden md:flex items-center gap-8 text-[15px] font-medium text-[#193B2B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#D9A441] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart & Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`কার্ট খুলুন, ${toBanglaDigits(cartCount)}টি জার নির্বাচিত`}
            className="relative inline-flex h-11 w-11 items-center justify-center text-[#193B2B] hover:bg-[#EDE2CE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B]"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span
              data-testid="header-cart-count"
              className="absolute top-1.5 right-1.5 inline-flex min-w-[18px] h-[18px] items-center justify-center rounded-full bg-[#A13D2D] px-1 text-[11px] font-bold leading-none text-[#FAF6ED] tabular-nums"
            >
              {toBanglaDigits(cartCount)}
            </span>
          </button>

          <button
            type="button"
            onClick={onScrollToOrder}
            className="hidden sm:inline-flex items-center justify-center h-11 px-6 bg-[#193B2B] text-[#FAF6ED] text-[15px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#112A1E] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2"
          >
            অর্ডার করুন
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center text-[#193B2B] hover:bg-[#EDE2CE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="মোবাইল নেভিগেশন"
          className="md:hidden border-t border-[#193B2B]/12 bg-[#FAF6ED] px-4 py-4"
        >
          <ul className="flex flex-col divide-y divide-[#193B2B]/10">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex h-12 items-center text-base font-medium text-[#193B2B] hover:text-[#A13D2D]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onScrollToOrder();
            }}
            className="mt-3 w-full h-11 bg-[#193B2B] text-[#FAF6ED] text-base font-semibold hover:bg-[#112A1E] transition-colors cursor-pointer"
          >
            অর্ডার করুন
          </button>
        </nav>
      )}
    </header>
  );
}
