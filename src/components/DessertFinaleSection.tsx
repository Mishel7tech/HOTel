import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';

gsap.registerPlugin(ScrollTrigger);

export function DessertFinaleSection() {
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

  const totalFrames = restaurantConfig.videos.dessertFinale.frameCount;

  return (
    <section
      id="dessert-finale"
      ref={sectionRef}
      className="relative border-t border-[#C9A461]/15 bg-[#090807]"
    >
      <div ref={runwayRef} className="relative min-h-[260vh]">
        <div className="sticky top-0 flex h-[100svh] items-end overflow-hidden py-16 sm:py-24">
          {/* Full-Screen Scroll-Scrubbed V04 Canvas */}
          <ScrollSequenceCanvas
            frameFolder={restaurantConfig.videos.dessertFinale.frameFolder}
            frameCount={totalFrames}
            poster={restaurantConfig.videos.dessertFinale.poster}
            alt={restaurantConfig.videos.dessertFinale.alt}
            progress={scrollProgress}
            scale={prefersReducedMotion ? 1 : 1 + scrollProgress * 0.07}
            onFrameChange={(idx) => setActiveFrame(idx + 1)}
            className="absolute inset-0 h-full w-full"
          />

          {/* Warm Golden Vignette Scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/40 to-[#090807]/55"
          />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-[#DFBE7D]">
                <span className="tabular-nums">06</span>
                <span aria-hidden="true" className="h-px w-8 bg-[#DFBE7D]/60" />
                <span>The Dessert Finale</span>
              </div>

              <h2 className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-medium text-[#F3ECE0] leading-[1.06] text-balance">
                Every Meal Deserves a Beautiful Ending.
              </h2>

              <p className="mt-5 max-w-xl text-sm sm:text-base text-[#F3ECE0]/85 leading-relaxed">
                Scroll to pour warm saffron and pistachio rabri from the engraved silver ladle over silver-leafed gulab jamun.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs text-[#DFBE7D]">
                <div className="flex flex-wrap items-center gap-3">
                  <span>Silver Varq</span>
                  <span aria-hidden="true">·</span>
                  <span>Kashmiri Saffron Strands</span>
                  <span aria-hidden="true">·</span>
                  <span>Toasted Pistachio Slivers</span>
                </div>
                <span className="tabular-nums text-[#C9A461]">
                  Frame {String(activeFrame).padStart(3, '0')} / {totalFrames}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
