import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsap';
import { FloatingSpiceField } from '../three/FloatingSpiceField';

export function BrandStory() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('[data-story-reveal]');
      gsap.from(blocks, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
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
      id="our-story"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#D6AE70]/15 bg-[#21140F]/45 py-24 sm:py-32"
    >
      {/* Interactive 3D Floating Cardamom, Cinnamon, Cloves & Ginger */}
      <div className="pointer-events-none absolute inset-0 z-[4]">
        <FloatingSpiceField variant="story" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Visual */}
          <div data-story-reveal className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden border border-[#D6AE70]/20 bg-[#090807]">
              <img
                src="/images/posters/brewing_story.jpg"
                alt="Authentic Indian masala chai simmering inside a hand-finished copper saucepan"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/70 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-sans text-xs tracking-[0.2em] uppercase text-[#D6AE70]">
                  Slow Simmer · Copper Vessel · Small Batch
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div
            data-story-reveal
            className="flex flex-col justify-between lg:col-span-6 lg:py-4"
          >
            <div>
              <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
                Our Story
              </p>

              <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
                EVERY CUP HAS A STORY.
              </h2>

              <p className="mt-6 font-sans text-base leading-relaxed text-[#F5EBDD]/90 sm:text-lg">
                Rooted in the warmth of Indian tradition, CHAI celebrates the simple pleasure of a perfectly prepared cup.
              </p>

              <p className="mt-5 font-sans text-sm leading-relaxed text-[#F5EBDD]/75 sm:text-base">
                Before masala chai became rushed into teabags and syrups, it lived on kitchen stoves at dawn—whole green cardamom bruised in mortar, ginger grated into simmering water, and Assam leaves bloomed until copper-amber. We craft every tin so that unhurried ritual returns to your table.
              </p>
            </div>

            <div className="mt-10 border-t border-[#D6AE70]/20 pt-8">
              <div className="grid grid-cols-3 gap-6">
                <div>
                  <p className="font-serif text-2xl font-medium tabular-nums text-[#D6AE70] sm:text-3xl">
                    48h
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F5EBDD]/70">
                    Crack-to-seal spice window
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-medium tabular-nums text-[#D6AE70] sm:text-3xl">
                    98°C
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F5EBDD]/70">
                    Ideal copper simmer
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl font-medium tabular-nums text-[#D6AE70] sm:text-3xl">
                    100%
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#F5EBDD]/70">
                    Whole botanicals, zero oils
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <a
                  href="/collections"
                  onClick={(e) => {
                    e.preventDefault();
                    window.history.pushState(null, '', '/collections');
                    window.dispatchEvent(new PopStateEvent('popstate'));
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className="inline-flex min-h-[44px] items-center gap-3 font-sans text-xs font-semibold tracking-[0.2em] uppercase text-[#D6AE70] transition-colors hover:text-[#F5EBDD]"
                >
                  <span>Browse the Reserve Collection</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/our-story"
                  onClick={(e) => {
                    e.preventDefault();
                    window.history.pushState(null, '', '/our-story');
                    window.dispatchEvent(new PopStateEvent('popstate'));
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className="inline-flex min-h-[44px] items-center font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#F5EBDD]/75 transition-colors hover:text-[#D6AE70]"
                >
                  Read Full Heritage
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
