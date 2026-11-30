import React from 'react';
import { ArrowRight } from 'lucide-react';
import { RouterLink } from '../common/RouterLink';

export function FinalCTA() {
  return (
    <footer className="relative z-10 border-t border-[#D6AE70]/20 bg-[#21140F]/68 text-[#F5EBDD]">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-14">
        {/* Final Call to Action */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#D6AE70]/20 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              The Final Pour
            </p>
            <h2 className="font-serif text-4xl leading-[1.04] font-medium text-[#F5EBDD] sm:text-5xl">
              MAKE EVERY MOMENT A CHAI MOMENT.
            </h2>
          </div>

          <RouterLink
            href="/collections"
            className="inline-flex min-h-[48px] items-center gap-3 bg-[#D6AE70] px-8 py-3.5 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors duration-200 hover:bg-[#F5EBDD] whitespace-nowrap shrink-0"
          >
            <span>EXPLORE OUR COLLECTION</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>

        {/* Footer Directory */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <RouterLink
              href="/"
              className="font-serif text-3xl font-semibold tracking-[0.22em] text-[#F5EBDD]"
            >
              CHAI
            </RouterLink>
            <p className="mt-3 max-w-xs font-sans text-xs leading-relaxed text-[#F5EBDD]/65">
              Crafted with single-estate Upper Assam leaves and freshly cracked whole Indian spices.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-8">
            <div>
              <p className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70]">
                House
              </p>
              <ul className="mt-4 space-y-2.5 font-sans text-sm text-[#F5EBDD]/80">
                <li>
                  <RouterLink href="/our-story" className="transition-colors hover:text-[#D6AE70]">
                    About CHAI
                  </RouterLink>
                </li>
                <li>
                  <RouterLink href="/collections" className="transition-colors hover:text-[#D6AE70]">
                    Shop
                  </RouterLink>
                </li>
                <li>
                  <RouterLink
                    href="/collections/masala-chai"
                    className="transition-colors hover:text-[#D6AE70]"
                  >
                    Collections
                  </RouterLink>
                </li>
                <li>
                  <RouterLink href="/ingredients" className="transition-colors hover:text-[#D6AE70]">
                    Ingredients
                  </RouterLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70]">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 font-sans text-sm text-[#F5EBDD]/80">
                <li>
                  <RouterLink href="/contact" className="transition-colors hover:text-[#D6AE70]">
                    Contact
                  </RouterLink>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="transition-colors hover:text-[#D6AE70]"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <RouterLink href="/search" className="transition-colors hover:text-[#D6AE70]">
                    Search Catalog
                  </RouterLink>
                </li>
                <li>
                  <RouterLink href="/cart" className="transition-colors hover:text-[#D6AE70]">
                    Shopping Bag
                  </RouterLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70]">
                Legal
              </p>
              <ul className="mt-4 space-y-2.5 font-sans text-sm text-[#F5EBDD]/80">
                <li>
                  <RouterLink
                    href="/pages/privacy-policy"
                    className="transition-colors hover:text-[#D6AE70]"
                  >
                    Privacy Policy
                  </RouterLink>
                </li>
                <li>
                  <RouterLink
                    href="/pages/terms"
                    className="transition-colors hover:text-[#D6AE70]"
                  >
                    Terms and Conditions
                  </RouterLink>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#D6AE70]/15 pt-8 pb-10 font-sans text-xs text-[#F5EBDD]/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CHAI. Luxury Indian Tea House.</p>
          <p>Demo Storefront · Shopify Storefront API Ready</p>
        </div>
      </div>
    </footer>
  );
}
