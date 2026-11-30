import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Experience', href: '#experience' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#090807]/90 border-b border-[#C9A461]/20 backdrop-blur-md py-3.5'
            : 'bg-gradient-to-b from-[#090807]/85 via-[#090807]/45 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#home');
            }}
            className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] text-[#F3ECE0] hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0"
          >
            {restaurantConfig.brand.wordmark}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F3ECE0]/80"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="relative py-1 hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C9A461] after:transition-all after:duration-200 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Drawer Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#reservation');
              }}
              className="hidden sm:inline-flex items-center justify-center border border-[#C9A461]/70 bg-[#C9A461]/12 px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F3ECE0] hover:bg-[#C9A461] hover:text-[#090807] transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              Reserve Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-11 w-11 items-center justify-center border border-[#C9A461]/30 bg-[#12100E]/80 text-[#F3ECE0] hover:border-[#C9A461] transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-[60] lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#090807]/80 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className={`absolute top-0 right-0 h-full w-full max-w-sm bg-[#0E0C0A] border-l border-[#C9A461]/25 flex flex-col justify-between p-6 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-[#C9A461]/20 pb-5">
              <span className="font-serif text-xl font-semibold tracking-[0.18em] text-[#F3ECE0]">
                {restaurantConfig.brand.wordmark}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-[#C9A461]/30 text-[#F3ECE0] hover:border-[#C9A461]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2" aria-label="Mobile Links">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="flex min-h-[48px] items-center justify-between border-b border-white/5 px-2 font-serif text-2xl text-[#F3ECE0] hover:text-[#DFBE7D] transition-colors"
                >
                  <span>{link.label}</span>
                  <span className="font-sans text-xs tracking-widest text-[#C9A461]/70 tabular-nums">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="pt-6 border-t border-[#C9A461]/20 space-y-4">
            <a
              href="#reservation"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#reservation');
              }}
              className="flex min-h-[48px] w-full items-center justify-center bg-[#C9A461] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[#090807] hover:bg-[#DFBE7D] transition-colors"
            >
              Reserve a Table
            </a>
            <p className="text-xs text-[#A89E8E] text-center">
              {restaurantConfig.brand.categoryLabel}
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
