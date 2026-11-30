import React, { useEffect, useState } from 'react';
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useRouter } from '../../hooks/useRouter';
import { RouterLink } from '../common/RouterLink';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Ingredients', href: '/ingredients' },
  { label: 'Collections', href: '/collections' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const { itemCount, openCart, openSearch } = useCart();
  const { pathname } = useRouter();
  const [pastHero, setPastHero] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    const checkScroll = () => {
      if (!isHome) {
        setPastHero(true);
        return;
      }
      const heroSection = document.getElementById('home');
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        // Keep navbar transparent across the full hero + scroll-video cinema;
        // activate dark bar only after scrolling past the hero section.
        setPastHero(rect.bottom <= 88);
      } else {
        setPastHero(window.scrollY > window.innerHeight * 0.9);
      }
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const useDarkBar = !isHome || pastHero || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useDarkBar
          ? 'border-b border-[#D6AE70]/15 bg-[#090807]/95'
          : 'border-b border-transparent bg-transparent [text-shadow:0_1px_12px_rgba(9,8,7,0.75)]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 sm:h-20 sm:px-10 lg:px-14">
        {/* Left: CHAI Wordmark */}
        <RouterLink
          href="/"
          className="font-serif text-2xl font-semibold tracking-[0.22em] text-[#F5EBDD] transition-colors hover:text-[#D6AE70] whitespace-nowrap shrink-0 sm:text-[1.65rem]"
        >
          CHAI
        </RouterLink>

        {/* Center: Primary Route Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <RouterLink
                key={link.href}
                href={link.href}
                className={`group relative py-1 font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#D6AE70]' : 'text-[#F5EBDD]/85 hover:text-[#D6AE70]'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-[#D6AE70] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </RouterLink>
            );
          })}
        </nav>

        {/* Right: Search, Account, Shopping Bag, Mobile Menu */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search blends and ingredients"
            className="inline-flex h-11 w-11 items-center justify-center text-[#F5EBDD] transition-colors hover:text-[#D6AE70]"
          >
            <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </button>

          <RouterLink
            href="/account"
            aria-label="Customer account"
            className="inline-flex h-11 w-11 items-center justify-center text-[#F5EBDD] transition-colors hover:text-[#D6AE70]"
          >
            <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </RouterLink>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag with ${itemCount} items`}
            className="relative inline-flex h-11 items-center gap-2 px-2.5 text-[#F5EBDD] transition-colors hover:text-[#D6AE70] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span className="font-mono text-xs tabular-nums text-[#D6AE70]">
              {itemCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center text-[#F5EBDD] transition-colors hover:text-[#D6AE70] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-[#D6AE70]/15 bg-[#090807]/98 px-6 py-6 lg:hidden"
        >
          <div className="flex flex-col divide-y divide-[#D6AE70]/10">
            {NAV_LINKS.map((link) => (
              <RouterLink
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between font-serif text-xl tracking-wide text-[#F5EBDD] transition-colors hover:text-[#D6AE70]"
              >
                <span>{link.label}</span>
                <span className="text-xs tracking-[0.2em] uppercase text-[#D6AE70]/70">
                  Explore
                </span>
              </RouterLink>
            ))}
            <RouterLink
              href="/cart"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] items-center justify-between font-serif text-xl tracking-wide text-[#F5EBDD] transition-colors hover:text-[#D6AE70]"
            >
              <span>Shopping Bag ({itemCount})</span>
              <span className="text-xs tracking-[0.2em] uppercase text-[#D6AE70]/70">
                View Cart
              </span>
            </RouterLink>
          </div>
        </nav>
      )}
    </header>
  );
}
