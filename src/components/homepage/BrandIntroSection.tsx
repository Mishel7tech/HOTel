import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsap';
import { RouterLink } from '../common/RouterLink';

export function BrandIntroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from('[data-intro-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#D6AE70]/15 bg-[#21140F]/42 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div data-intro-reveal className="lg:col-span-7">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              House Philosophy
            </p>
            <h2 className="font-serif text-4xl leading-[1.04] font-medium text-[#F5EBDD] sm:text-5xl lg:text-6xl">
              THE ART OF A PERFECT CUP.
            </h2>
          </div>

          <div data-intro-reveal className="lg:col-span-5">
            <p className="font-sans text-base leading-relaxed text-[#F5EBDD]/85 sm:text-lg">
              Some traditions never fade. They become part of every moment. CHAI celebrates the warmth, flavour and heritage of authentic Indian tea.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <RouterLink
                href="/collections"
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
              >
                <span>Shop All Blends</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </RouterLink>
              <RouterLink
                href="/our-story"
                className="inline-flex min-h-[44px] items-center font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70] transition-colors hover:text-[#F5EBDD]"
              >
                Read Our Story
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
