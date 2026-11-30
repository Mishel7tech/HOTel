import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { SectionHeading } from './SectionHeading';

gsap.registerPlugin(ScrollTrigger);

const COOKING_CHAPTERS = [
  {
    id: 'spices',
    index: '01',
    title: 'Live Flame & Whole Spices',
    description:
      'Turmeric, Kashmiri red chilli, and green cardamom meet shimmering clarified butter inside a heavy hammered-copper kadhai.',
    targetProgress: 0.08,
  },
  {
    id: 'toss',
    index: '02',
    title: 'Paneer & Crisp Bell Peppers',
    description:
      'Hand-cut paneer cubes and vibrant red, yellow, and green peppers sear briskly over open fire while retaining tender texture.',
    targetProgress: 0.45,
  },
  {
    id: 'finish',
    index: '03',
    title: 'Julienned Ginger & Coriander',
    description:
      'Once the spiced reduction thickens to a velvety glaze, fresh coriander leaves and fine ginger strips lift the aroma.',
    targetProgress: 0.85,
  },
] as const;

export function ArtOfCookingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerAreaRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFrame, setActiveFrame] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion || !triggerAreaRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerAreaRef.current,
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

  const activeChapterIndex =
    scrollProgress < 0.34 ? 0 : scrollProgress < 0.68 ? 1 : 2;

  const jumpToProgress = (targetProgress: number) => {
    const el = triggerAreaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const totalFrames = restaurantConfig.videos.cookingArt.frameCount;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-[#C9A461]/15 bg-[#090807]"
    >
      <div ref={triggerAreaRef} className="relative min-h-[280vh]">
        <div className="sticky top-0 flex min-h-[100svh] flex-col justify-between overflow-hidden py-24 sm:py-28">
          {/* Full-Bleed Scroll-Scrubbed V02 Canvas */}
          <ScrollSequenceCanvas
            frameFolder={restaurantConfig.videos.cookingArt.frameFolder}
            frameCount={totalFrames}
            poster={restaurantConfig.videos.cookingArt.poster}
            alt={restaurantConfig.videos.cookingArt.alt}
            progress={scrollProgress}
            onFrameChange={(idx) => setActiveFrame(idx + 1)}
            className="absolute inset-0 h-full w-full"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/45 to-[#090807]/80"
          />

          {/* Foreground Editorial Layer */}
          <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-start justify-between gap-4 px-5 sm:px-8">
            <SectionHeading
              indexLabel="03"
              eyebrow="The Art of Cooking"
              title="Fire, Hammered Copper & Living Spice"
              subtitle="Every scroll advances frame-by-frame through our open-flame copper kadhai craft."
            />

            <div className="border border-[#C9A461]/30 bg-[#090807]/80 px-4 py-2 text-xs text-[#DFBE7D] tabular-nums">
              Frame {String(activeFrame).padStart(3, '0')} / {totalFrames}
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 mt-auto pt-12">
            {/* Scroll Progress Hairline */}
            <div className="mb-6 h-px w-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#C9A461] transition-transform duration-75 origin-left"
                style={{ transform: `scaleX(${Math.max(0.03, scrollProgress)})` }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {COOKING_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeChapterIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => jumpToProgress(chapter.targetProgress)}
                    className={`text-left border p-5 transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? 'border-[#C9A461] bg-[#090807]/90'
                        : 'border-white/15 bg-[#090807]/65 hover:border-[#C9A461]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs tracking-[0.16em]">
                      <span className={isActive ? 'text-[#DFBE7D]' : 'text-[#A89E8E]'}>
                        Stage {chapter.index}
                      </span>
                      <span className="text-[#C9A461] tabular-nums">
                        {(chapter.targetProgress * 7.9).toFixed(1)}s
                      </span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-2xl font-medium text-[#F3ECE0]">
                      {chapter.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#A89E8E] leading-relaxed">
                      {chapter.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
