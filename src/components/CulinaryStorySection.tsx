import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const CULINARY_PILLARS = [
  {
    index: '01',
    title: 'Unhurried Reductions',
    body: 'Gravies built slowly from roasted whole spices, vine-ripened tomatoes, cashew emulsions, and pure cultured butter so depth emerges naturally.',
  },
  {
    index: '02',
    title: 'Pure Vegetarian Craft',
    body: 'Every dish celebrates seasonal produce, freshly set cottage cheese, heirloom lentils, and fragrant basmati without compromise.',
  },
  {
    index: '03',
    title: 'Measured Hospitality',
    body: 'From the first warm lantern glow at the steps to the final saffron-scented sweet, pacing and warmth shape the entire evening.',
  },
] as const;

export function CulinaryStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const facadeImgRef = useRef<HTMLImageElement | null>(null);
  const entranceImgRef = useRef<HTMLImageElement | null>(null);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (facadeImgRef.current) {
        gsap.fromTo(
          facadeImgRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (entranceImgRef.current) {
        gsap.fromTo(
          entranceImgRef.current,
          { yPercent: 8 },
          {
            yPercent: -6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      textRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative scroll-mt-20 border-t border-[#C9A461]/15 bg-[#0D0B09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Prose */}
          <div className="lg:col-span-6">
            <SectionHeading
              indexLabel="02"
              eyebrow="Our Culinary Story"
              title="Reverence for Indian Vegetarian Gastronomy"
              subtitle="At Hotel Planet, vegetarian dining is not an alternative—it is the entire stage. Every course balances patience over the flame with aromatic precision and calm, attentive table service."
            />

            <div className="mt-12 space-y-8 border-t border-[#C9A461]/20 pt-8">
              {CULINARY_PILLARS.map((pillar, i) => (
                <div
                  key={pillar.index}
                  ref={(el) => {
                    textRefs.current[i] = el;
                  }}
                  className="grid grid-cols-[40px_1fr] gap-4 items-baseline"
                >
                  <span className="font-serif text-xl text-[#C9A461] tabular-nums">
                    {pillar.index}.
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-[#F3ECE0]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#A89E8E] leading-relaxed">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Dual-Frame Architectural Parallax (from verified V01 stills) */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 items-stretch">
            <div className="col-span-7 relative overflow-hidden border border-[#C9A461]/20 bg-[#12100E] aspect-[3/4]">
              <img
                ref={facadeImgRef}
                src={restaurantConfig.stills.v01Facade}
                alt="Hotel Planet illuminated exterior facade at dusk"
                referrerPolicy="no-referrer"
                className="h-[114%] w-full object-cover -mt-[7%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-xs tracking-wide text-[#F3ECE0]/90">
                Illuminated Exterior Marquee
              </p>
            </div>

            <div className="col-span-5 flex flex-col justify-between gap-4">
              <div className="relative overflow-hidden border border-[#C9A461]/20 bg-[#12100E] aspect-[4/5]">
                <img
                  ref={entranceImgRef}
                  src={restaurantConfig.stills.v01Entrance}
                  alt="Hotel Planet open glass entrance doors and illuminated reception"
                  referrerPolicy="no-referrer"
                  className="h-[114%] w-full object-cover -mt-[7%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/75 via-transparent to-transparent" />
              </div>

              <div className="border border-[#C9A461]/20 bg-[#12100E] p-5">
                <p className="text-xs tracking-[0.16em] text-[#C9A461]">Hospitality Ethos</p>
                <p className="mt-2 font-serif text-lg leading-snug text-[#F3ECE0]">
                  Warm amber architecture outside, unhurried spice craft within.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
