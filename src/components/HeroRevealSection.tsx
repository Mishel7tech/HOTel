import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Film } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';
import { ScrubbedVideo } from './ScrubbedVideo';

gsap.registerPlugin(ScrollTrigger);

export function HeroRevealSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  const prefersReducedMotion = usePrefersReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeFrame, setActiveFrame] = useState(1);
  const [watchFilmMode, setWatchFilmMode] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [headlineRef.current, copyRef.current, ctaRef.current],
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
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

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const chapterBeat =
    scrollProgress < 0.35
      ? {
          label: '01 · Illuminated Dusk Facade',
          note: 'Scroll down to glide up the stone steps into Hotel Planet.',
        }
      : scrollProgress < 0.72
      ? {
          label: '02 · The Golden Canopy',
          note: 'Warm amber lanterns and symmetrical architecture frame the approach.',
        }
      : {
          label: '03 · Stepping Inside',
          note: 'Glass doors open onto an unhurried evening of pure vegetarian dining.',
        };

  const totalFrames = restaurantConfig.videos.exteriorReveal.frameCount;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[280vh] bg-[#090807]"
      aria-label="Hotel Planet Scroll-Driven Entrance"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Scroll-Driven Frame Sequence Canvas (or optional continuous MP4 film) */}
        {watchFilmMode ? (
          <ScrubbedVideo
            src={restaurantConfig.videos.exteriorReveal.src}
            poster={restaurantConfig.videos.exteriorReveal.poster}
            alt={restaurantConfig.videos.exteriorReveal.alt}
            mode="ambient"
            priority
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <ScrollSequenceCanvas
            frameFolder={restaurantConfig.videos.exteriorReveal.frameFolder}
            frameCount={totalFrames}
            poster={restaurantConfig.videos.exteriorReveal.poster}
            alt={restaurantConfig.videos.exteriorReveal.alt}
            progress={scrollProgress}
            scale={prefersReducedMotion ? 1 : 1 + scrollProgress * 0.05}
            priority
            onFrameChange={(idx) => setActiveFrame(idx + 1)}
            className="absolute inset-0 h-full w-full"
          />
        )}

        {/* Measured Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/35 to-[#090807]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090807]/75 via-[#090807]/25 to-transparent"
        />

        {/* Editorial Hero Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-5 pt-28 pb-8 sm:px-8 sm:pt-32 sm:pb-10">
          <div
            className="my-auto max-w-3xl transition-opacity duration-300"
            style={{
              opacity: watchFilmMode
                ? 1
                : Math.max(0.25, 1 - Math.max(0, scrollProgress - 0.55) * 1.4),
            }}
          >
            <div className="flex items-center gap-3 text-xs font-medium tracking-[0.22em] text-[#DFBE7D]">
              <span>{restaurantConfig.brand.wordmark}</span>
              <span aria-hidden="true">·</span>
              <span>{restaurantConfig.brand.categoryLabel}</span>
            </div>

            <h1
              ref={headlineRef}
              className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.5rem] font-medium tracking-tight text-[#F3ECE0] leading-[1.05] text-balance"
            >
              {restaurantConfig.hero.headline}
            </h1>

            <p
              ref={copyRef}
              className="mt-6 max-w-xl text-base sm:text-lg text-[#F3ECE0]/85 leading-relaxed"
            >
              {restaurantConfig.hero.supportingCopy}
            </p>

            <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('reservation')}
                className="min-h-[48px] bg-[#C9A461] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#090807] hover:bg-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {restaurantConfig.hero.primaryCta}
              </button>

              <button
                type="button"
                onClick={() => scrollTo('menu')}
                className="min-h-[48px] border border-[#F3ECE0]/35 bg-[#090807]/45 px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-[#F3ECE0] hover:border-[#C9A461] hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {restaurantConfig.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Bottom Scroll Frame Scrubbing HUD */}
          <div className="space-y-4">
            {/* Live frame progress hairline */}
            <div className="h-px w-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-[#C9A461] origin-left transition-transform duration-75"
                style={{ transform: `scaleX(${Math.max(0.02, scrollProgress)})` }}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="text-xs text-[#A89E8E]">
                <span className="text-[#DFBE7D] tracking-[0.14em]">{chapterBeat.label}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{chapterBeat.note}</span>
              </div>

              <div className="flex items-center gap-4">
                {!watchFilmMode && (
                  <span className="text-xs text-[#C9A461] tabular-nums">
                    Frame {String(activeFrame).padStart(3, '0')} / {totalFrames}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setWatchFilmMode((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-2 border border-white/20 bg-[#090807]/75 px-3.5 py-1.5 text-xs text-[#F3ECE0]/85 hover:border-[#C9A461] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Film className="h-3.5 w-3.5 text-[#C9A461]" />
                  <span>{watchFilmMode ? 'Back to Scroll Frames' : 'Autoplay Film'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('story')}
                  className="inline-flex min-h-[38px] items-center gap-2 text-xs tracking-[0.16em] text-[#DFBE7D] hover:text-[#F3ECE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Scroll Down</span>
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
