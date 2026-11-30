import React from 'react';
import { RouterLink } from '../components/common/RouterLink';
import { IngredientsSection } from '../components/sections/IngredientsSection';

export function IngredientsPage() {
  return (
    <div className="min-h-screen bg-[#090807]/60 pt-20">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
        <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
          Provenance &amp; Botanicals
        </p>
        <h1 className="max-w-3xl font-serif text-4xl leading-[1.04] font-medium text-[#F5EBDD] sm:text-6xl">
          Every spice has a season, a slope, and a purpose.
        </h1>
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#F5EBDD]/80 sm:text-lg">
          From Brahmaputra river estates in Upper Assam to shade-grown cardamom slopes in Kerala&apos;s Western Ghats, explore the five botanical pillars behind every CHAI blend.
        </p>
        <div className="mt-8">
          <RouterLink
            href="/collections"
            className="inline-flex min-h-[44px] items-center bg-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
          >
            Shop Blends Made With These Botanicals
          </RouterLink>
        </div>
      </div>

      <IngredientsSection />
    </div>
  );
}
