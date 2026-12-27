import { useEffect, useState, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { KhatiGheeLogo } from './BrandArt';

interface NavbarProps {
  showProducts?: boolean;
  showOrigin?: boolean;
  showReviews?: boolean;
  showFaq?: boolean;
  onScrollToOrder: () => void;
}

interface NavItem {
  id: 'products' | 'origin' | 'reviews' | 'faq';
  href: string;
  label: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { id: 'products', href: '#products', label: 'আমাদের ঘি' },
  { id: 'origin', href: '#origin', label: 'কেন আমাদের ঘি?' },
  { id: 'reviews', href: '#reviews', label: 'গ্রাহকদের মতামত' },
  { id: 'faq', href: '#faq', label: 'সাধারণ জিজ্ঞাসা' },
] as const;

export function Navbar({
  showProducts = true,
  showOrigin = true,
  showReviews = true,
  showFaq = true,
  onScrollToOrder,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const visibilityMap: Record<NavItem['id'], boolean> = {
    products: showProducts,
    origin: showOrigin,
    reviews: showReviews,
    faq: showFaq,
  };

  const visibleLinks = NAV_ITEMS.filter((item) => visibilityMap[item.id]);

  useEffect(() => {
    const sections = visibleLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [showProducts, showOrigin, showReviews, showFaq]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, targetId: string) {
    const target = document.getElementById(targetId);
    if (!target) return;

    event.preventDefault();
    setMobileMenuOpen(false);
    setActiveId(targetId);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${targetId}`);
  }

  function handleLogoClick(event: MouseEvent<HTMLAnchorElement>) {
    const topEl = document.getElementById('top');
    if (!topEl) return;

    event.preventDefault();
    setMobileMenuOpen(false);
    setActiveId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.history.replaceState(null, '', '#top');
  }

  function handleOrderClick() {
    setMobileMenuOpen(false);
    onScrollToOrder();
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#193B2B]/14 bg-[#FAF6ED]/96 backdrop-blur-xs">
      <div className="mx-auto flex lg:grid lg:grid-cols-[1fr_auto_1fr] h-[64px] md:h-[72px] max-w-[1280px] items-center justify-between gap-3 sm:gap-5 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <a
          href="#top"
          onClick={handleLogoClick}
          aria-label="KhatiGhee হোম"
          className="justify-self-start inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-4 active:opacity-80"
        >
          <KhatiGheeLogo tone="dark" compact />
        </a>

        {/* Center: Primary Navigation (Desktop) */}
        <nav
          aria-label="প্রধান নেভিগেশন"
          className="hidden lg:flex items-center justify-center gap-7 xl:gap-8"
        >
          {visibleLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.id)}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex items-center h-[72px] whitespace-nowrap shrink-0 text-[15px] font-semibold leading-none border-b-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-[-6px] active:text-[#112A1E] ${
                  isActive
                    ? 'text-[#193B2B] border-[#D9A441]'
                    : 'text-[#193B2B]/88 border-transparent hover:text-[#193B2B] hover:border-[#D9A441]/70'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Primary Order CTA & Mobile Hamburger */}
        <div className="justify-self-end flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={handleOrderClick}
            className="inline-flex items-center justify-center h-10 md:h-11 px-3.5 sm:px-5 md:px-6 bg-[#193B2B] text-[#FAF6ED] text-[13.5px] sm:text-[14.5px] md:text-[15px] font-semibold leading-none whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#112A1E] active:bg-[#0D2117] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-2"
          >
            এখনই অর্ডার করুন
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center text-[#193B2B] hover:bg-[#EDE2CE] active:bg-[#DFD0B5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-[-2px]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Compact Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="মোবাইল নেভিগেশন"
          className="lg:hidden border-t border-[#193B2B]/14 bg-[#FAF6ED] px-4 sm:px-6 py-2"
        >
          <ul className="flex flex-col divide-y divide-[#193B2B]/10">
            {visibleLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`flex min-h-[48px] items-center justify-between text-[15.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#193B2B] focus-visible:outline-offset-[-2px] ${
                      isActive ? 'text-[#193B2B]' : 'text-[#193B2B]/85 hover:text-[#112A1E]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#D9A441] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
