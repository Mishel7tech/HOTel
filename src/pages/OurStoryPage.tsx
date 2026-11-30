import React from 'react';
import { BrewingExperienceSection } from '../components/homepage/BrewingExperienceSection';
import { WhyChaiSection } from '../components/homepage/WhyChaiSection';
import { BrandStory } from '../components/sections/BrandStory';

export function OurStoryPage() {
  return (
    <div className="min-h-screen bg-[#090807]/60 pt-20">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24 lg:px-14">
        <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
          Heritage &amp; Craftsmanship
        </p>
        <h1 className="max-w-3xl font-serif text-4xl leading-[1.04] font-medium text-[#F5EBDD] sm:text-6xl">
          Born from morning kitchens across India.
        </h1>
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-[#F5EBDD]/80 sm:text-lg">
          CHAI began with a simple frustration: real masala chai is one of the world&apos;s great culinary rituals, yet modern packaging flattened it into dust and sugary concentrates. We set out to honour whole-spice alchemy and single-estate Assam leaf in a luxury format worthy of the cup.
        </p>
      </div>

      <BrandStory />
      <WhyChaiSection />
      <BrewingExperienceSection />
    </div>
  );
}
