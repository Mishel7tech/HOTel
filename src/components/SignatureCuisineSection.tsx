import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const PANEER_LAYERS = [
  {
    id: 'reduction',
    label: 'Velvety Reduction',
    heading: 'Slow-Simmered Heirloom Gravy',
    detail:
      'Sun-ripened tomatoes, soaked cashews, and gentle warm spices are milled and simmered until satin-smooth in dark clay and copper vessels.',
    targetProgress: 0.1,
  },
  {
    id: 'butter',
    label: 'Cultured Butter & Cream',
    heading: 'Melting Butter Ribbon',
    detail:
      'A chilled square of cultured white-gold butter melts slowly across the piping hot paneer, swirling naturally into delicate cream ribbons.',
    targetProgress: 0.48,
  },
  {
    id: 'herb',
    label: 'Fresh Coriander Crown',
    heading: 'Table-Ready Aromatic Finish',
    detail:
      'Hand-selected fresh coriander sprigs crown the stoneware bowl moments before service, balancing richness with bright herbal lift.',
    targetProgress: 0.86,
  },
] as const;

export function SignatureCuisineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const runwayRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFrame, setActiveFrame] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion || !runwayRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: runwayRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.2,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const activeIndex = scrollProgress < 0.34 ? 0 : scrollProgress < 0.7 ? 1 : 2;
  const activeLayer = PANEER_LAYERS[activeIndex];

  const jumpToProgress = (targetProgress: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const totalFrames = restaurantConfig.videos.signaturePaneer.frameCount;

  return (
    <section
      id="signature-cuisine"
      ref={sectionRef}
      className="relative border-t border-[#C9A461]/15 bg-[#0D0B09]"
    >
      <div ref={runwayRef} className="relative min-h-[250vh]">
        <div className="sticky top-0 flex min-h-[100svh] items-center py-20 sm:py-24">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              {/* Left: Scroll-Scrubbed V03 Canvas */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div className="relative overflow-hidden border border-[#C9A461]/25 bg-[#090807] aspect-[16/10] lg:h-[520px]">
                  <ScrollSequenceCanvas
                    frameFolder={restaurantConfig.videos.signaturePaneer.frameFolder}
                    frameCount={totalFrames}
                    poster={restaurantConfig.videos.signaturePaneer.poster}
                    alt={restaurantConfig.videos.signaturePaneer.alt}
                    progress={scrollProgress}
                    scale={prefersReducedMotion ? 1 : 1 + scrollProgress * 0.06}
                    onFrameChange={(idx) => setActiveFrame(idx + 1)}
                    className="h-full w-full"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/85 via-transparent to-transparent"
                  />

                  <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F3ECE0]/90">
                    <span className="tracking-[0.14em] text-[#DFBE7D]">
                      Signature Paneer Curry
                    </span>
                    <span className="text-[#C9A461] tabular-nums">
                      Frame {String(activeFrame).padStart(3, '0')} / {totalFrames}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right: Scroll-Synchronized Flavor Anatomy */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <SectionHeading
                    indexLabel="04"
                    eyebrow="Signature Vegetarian Cuisine"
                    title="Velvet Paneer, Cultured Butter & Fresh Herb"
                    subtitle="As you scroll, watch fresh coriander land over melting butter and rising steam in hand-thrown stoneware."
                  />

                  <div className="mt-8">
                    <div className="h-px w-full bg-white/10 overflow-hidden mb-5">
                      <div
                        className="h-full bg-[#C9A461] origin-left transition-transform duration-75"
                        style={{ transform: `scaleX(${Math.max(0.04, scrollProgress)})` }}
                      />
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {PANEER_LAYERS.map((layer, idx) => {
                        const active = idx === activeIndex;
                        return (
                          <button
                            key={layer.id}
                            type="button"
                            onClick={() => jumpToProgress(layer.targetProgress)}
                            className={`min-h-[40px] border px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                              active
                                ? 'border-[#C9A461] bg-[#C9A461] text-[#090807]'
                                : 'border-[#C9A461]/25 bg-[#12100E] text-[#F3ECE0]/85 hover:border-[#C9A461]'
                            }`}
                          >
                            {layer.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-5 border border-[#C9A461]/20 bg-[#12100E] p-6">
                      <h3 className="font-serif text-2xl font-medium text-[#DFBE7D]">
                        {activeLayer.heading}
                      </h3>
                      <p className="mt-3 text-sm text-[#F3ECE0]/80 leading-relaxed">
                        {activeLayer.detail}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 flex items-center justify-between text-xs text-[#A89E8E]">
                  <span>100% Pure Vegetarian Kitchen</span>
                  <a
                    href="#menu"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-[#C9A461] hover:text-[#DFBE7D] transition-colors"
                  >
                    Explore Paneer Specialties →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
