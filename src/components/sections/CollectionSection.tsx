import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../../data/products';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsap';
import { ProductCard } from '../shop/ProductCard';

const CATEGORIES = [
  'All Blends',
  'Signature Blends',
  'Spiced Infusions',
  'Aromatic Classics',
  'Pure Estates',
];

export function CollectionSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('All Blends');

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All Blends') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-product-card]');
      gsap.from(cards, {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="relative border-t border-[#D6AE70]/15 bg-[#090807]/38 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#D6AE70]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              The Collection
            </p>
            <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
              Curated blends for the unhurried ritual.
            </h2>
          </div>

          <div className="max-w-md">
            <p className="font-sans text-xs leading-relaxed text-[#F5EBDD]/65 sm:text-sm">
              Editable sample catalog structured for Shopify Storefront API integration. Select any tin size or inspect full tasting notes.
            </p>
            <a
              href="/collections"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/collections');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="mt-3 inline-block font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70] transition-colors hover:text-[#F5EBDD]"
            >
              View All Collections &amp; Filters →
            </a>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter tea collection"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] border px-4 py-2 font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-[#D6AE70] bg-[#D6AE70] text-[#090807]'
                    : 'border-[#D6AE70]/20 bg-transparent text-[#F5EBDD]/75 hover:border-[#D6AE70]/50 hover:text-[#F5EBDD]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
