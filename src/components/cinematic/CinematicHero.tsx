import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsap';

export interface CinematicHeroHandle {
  updateHeroOverlay: (opacity: number, translateY: number) => void;
}

interface CinematicHeroProps {
  onExploreExperience: () => void;
  onDiscoverStory: () => void;
}

/**
 * Opening Hero overlay positioned at y = 0 inside the unified pinned cinema stage.
 * Glides out cleanly as the visitor scrolls into Scene 01 while the first chai glass
 * frames advance seamlessly underneath.
 */
export const CinematicHero = forwardRef<CinematicHeroHandle, CinematicHeroProps>(
  function CinematicHero({ onExploreExperience, onDiscoverStory }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const headlineRef = useRef<HTMLHeadingElement | null>(null);
    const copyRef = useRef<HTMLParagraphElement | null>(null);
    const ctaRef = useRef<HTMLDivElement | null>(null);

    useImperativeHandle(ref, () => ({
      updateHeroOverlay: (opacity: number, translateY: number) => {
        if (!containerRef.current) return;
        containerRef.current.style.opacity = String(opacity);
        containerRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
        containerRef.current.style.pointerEvents = opacity > 0.15 ? 'auto' : 'none';
      },
    }));

    useEffect(() => {
      if (prefersReducedMotion() || !containerRef.current) return;
      const gsap = ensureGsapRegistered();

      const ctx = gsap.context(() => {
        gsap.from([headlineRef.current, copyRef.current, ctaRef.current], {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }, containerRef);

      return () => ctx.revert();
    }, []);

    return (
      <div
        ref={containerRef}
        style={{ willChange: 'opacity, transform' }}
        className="absolute inset-0 z-25 flex h-full w-full items-center pt-16 pb-16"
      >
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-14">
          <div className="max-w-2xl">
            <p className="mb-5 font-sans text-xs font-medium tracking-[0.28em] uppercase text-[#D6AE70]">
              Single-Estate Assam · Whole Heritage Spices
            </p>

            <h1
              ref={headlineRef}
              className="font-serif text-[clamp(2.65rem,5.4vw,4.75rem)] leading-[1.02] font-medium tracking-tight text-[#F5EBDD]"
            >
              NOT JUST TEA.
              <br />
              <span className="text-[#D6AE70]">IT&apos;S AN EXPERIENCE.</span>
            </h1>

            <p
              ref={copyRef}
              className="mt-6 max-w-md font-sans text-base leading-relaxed text-[#F5EBDD]/90 sm:text-lg"
            >
              Discover the art of authentic Indian chai.
            </p>

            <div ref={ctaRef} className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onExploreExperience}
                className="inline-flex min-h-[48px] items-center gap-3 bg-[#D6AE70] px-7 py-3.5 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors duration-200 hover:bg-[#F5EBDD] whitespace-nowrap shrink-0"
              >
                <span>EXPLORE THE EXPERIENCE</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onDiscoverStory}
                className="inline-flex min-h-[48px] items-center border border-[#D6AE70]/50 bg-[#090807]/65 px-7 py-3.5 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#F5EBDD] transition-colors duration-200 hover:border-[#D6AE70] hover:text-[#D6AE70] whitespace-nowrap shrink-0"
              >
                DISCOVER OUR STORY
              </button>
            </div>
          </div>
        </div>

        {/* Subtle Scroll Cue */}
        <div className="pointer-events-none absolute right-6 bottom-13 hidden items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#F5EBDD]/65 sm:right-10 sm:flex lg:right-14">
          <span>Scroll to begin the film</span>
          <span className="h-px w-10 bg-[#D6AE70]/60" aria-hidden="true" />
        </div>
      </div>
    );
  }
);
