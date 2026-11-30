import React from 'react';
import { CinematicVideoSequence } from '../components/cinematic/CinematicVideoSequence';
import { BrandIntroSection } from '../components/homepage/BrandIntroSection';
import { BrewingExperienceSection } from '../components/homepage/BrewingExperienceSection';
import { NewsletterSection } from '../components/homepage/NewsletterSection';
import { TestimonialsSection } from '../components/homepage/TestimonialsSection';
import { WhyChaiSection } from '../components/homepage/WhyChaiSection';
import { BrandStory } from '../components/sections/BrandStory';
import { CollectionSection } from '../components/sections/CollectionSection';
import { IngredientsSection } from '../components/sections/IngredientsSection';

export function HomePage() {
  return (
    <>
      <CinematicVideoSequence />
      <BrandIntroSection />
      <IngredientsSection />
      <CollectionSection />
      <WhyChaiSection />
      <BrewingExperienceSection />
      <TestimonialsSection />
      <BrandStory />
      <NewsletterSection />
    </>
  );
}
