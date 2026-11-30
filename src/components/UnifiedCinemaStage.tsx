import { ChangeEvent, createRef, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Pause, Play } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollSequenceCanvas } from './ScrollSequenceCanvas';

gsap.registerPlugin(ScrollTrigger);

interface CinemaAct {
  id: string;
  num: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  video: {
    src: string;
    poster: string;
    frameFolder: string;
    frameCount: number;
    alt: string;
  };
  rangeStart: number;
  rangeEnd: number;
}

const CINEMA_ACTS: CinemaAct[] = [
  {
    id: 'act-1',
    num: '01',
    shortLabel: 'Arrival',
    eyebrow: 'Hotel Planet · Pure Vegetarian Dining',
    headline: 'An Experience Beyond Dining',
    subtitle: 'Discover Indian vegetarian cuisine, crafted with passion and served with elegance.',
    video: restaurantConfig.videos.exteriorReveal,
    rangeStart: 0.0,
    rangeEnd: 0.25,
  },
  {
    id: 'act-2',
    num: '02',
    shortLabel: 'Kitchen Fire',
    eyebrow: 'The Art of Cooking',
    headline: 'Fire, Hammered Copper & Living Spice',
    subtitle: 'Whole spices bloom over open flame with fresh paneer, peppers, and coriander.',
    video: restaurantConfig.videos.cookingArt,
    rangeStart: 0.25,
    rangeEnd: 0.5,
  },
  {
    id: 'act-3',
    num: '03',
    shortLabel: 'Signature Paneer',
    eyebrow: 'Signature Vegetarian Cuisine',
    headline: 'Velvet Paneer & Cultured Butter',
    subtitle: 'Slow-simmered stoneware paneer finished with melting butter and fresh herb.',
    video: restaurantConfig.videos.signaturePaneer,
    rangeStart: 0.5,
    rangeEnd: 0.75,
  },
  {
    id: 'act-4',
    num: '04',
    shortLabel: 'Dessert Finale',
    eyebrow: 'The Sweet Finale',
    headline: 'Every Meal Deserves a Beautiful Ending.',
    subtitle: 'Silver-leaf gulab jamun bathed in saffron and pistachio rabri.',
    video: restaurantConfig.videos.dessertFinale,
    rangeStart: 0.75,
    rangeEnd: 1.0,
  },
];

function clamp01(val: number): number {
  return Math.max(0, Math.min(1, val));
}

function getActOpacity(progress: number, index: number): number {
  const act = CINEMA_ACTS[index];
  const fade = 0.032;

  if (index === 0) {
    if (progress <= act.rangeEnd - fade) return 1;
    if (progress >= act.rangeEnd + fade) return 0;
    return 1 - (progress - (act.rangeEnd - fade)) / (fade * 2);
  }

  if (index === CINEMA_ACTS.length - 1) {
    if (progress <= act.rangeStart - fade) return 0;
    if (progress >= act.rangeStart + fade) return 1;
    return (progress - (act.rangeStart - fade)) / (fade * 2);
  }

  if (progress <= act.rangeStart - fade || progress >= act.rangeEnd + fade) {
    return 0;
  }
  if (progress < act.rangeStart + fade) {
    return (progress - (act.rangeStart - fade)) / (fade * 2);
  }
  if (progress > act.rangeEnd - fade) {
    return 1 - (progress - (act.rangeEnd - fade)) / (fade * 2);
  }
  return 1;
}

export function UnifiedCinemaStage() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inlineVideoRef = useRef<HTMLVideoElement | null>(null);
  const sliderRef = useRef<HTMLInputElement | null>(null);

  // Per-act refs updated directly inside GSAP ScrollTrigger for 60fps smoothness
  const actLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textLayerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const segFillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const actProgressRefs = useMemo(
    () => CINEMA_ACTS.map(() => createRef<number>() as { current: number }),
    []
  );

  // Initialize progress refs cleanly
  useMemo(() => {
    actProgressRefs.forEach((ref) => {
      if (ref.current === null || ref.current === undefined) {
        ref.current = 0;
      }
    });
  }, [actProgressRefs]);

  const prefersReducedMotion = usePrefersReducedMotion();

  const [activeActIndex, setActiveActIndex] = useState(0);
  const [preloadUpToAct, setPreloadUpToAct] = useState(0);
  const [frameLabel, setFrameLabel] = useState('001');
  const [isPlayingActiveVideo, setIsPlayingActiveVideo] = useState(false);

  // GSAP ScrollTrigger master scrubbing engine
  useEffect(() => {
    if (!sectionRef.current) return;

    const applyProgress = (p: number) => {
      const clamped = clamp01(p);

      // Determine active act
      const nextActIdx =
        clamped < 0.25 ? 0 : clamped < 0.5 ? 1 : clamped < 0.75 ? 2 : 3;

      setActiveActIndex((prev) => (prev !== nextActIdx ? nextActIdx : prev));

      // Trigger preloading of upcoming act ahead of crossfade
      if (clamped >= 0.08) setPreloadUpToAct((prev) => Math.max(prev, 1));
      if (clamped >= 0.32) setPreloadUpToAct((prev) => Math.max(prev, 2));
      if (clamped >= 0.57) setPreloadUpToAct((prev) => Math.max(prev, 3));

      // Sync timeline slider value without React re-render
      if (sliderRef.current) {
        sliderRef.current.value = String(Math.round(clamped * 1000));
      }

      // Update each act's canvas progress, opacity, subtle scale, and minimal text opacity
      CINEMA_ACTS.forEach((act, idx) => {
        const span = act.rangeEnd - act.rangeStart;
        const localP = clamp01((clamped - act.rangeStart) / span);
        actProgressRefs[idx].current = localP;

        const opacity = prefersReducedMotion
          ? idx === 0
            ? 1
            : 0
          : getActOpacity(clamped, idx);

        const layerEl = actLayerRefs.current[idx];
        if (layerEl) {
          layerEl.style.opacity = opacity.toFixed(3);
          layerEl.style.pointerEvents = opacity > 0.3 ? 'auto' : 'none';
          const scale = prefersReducedMotion ? 1 : 1 + localP * 0.04;
          layerEl.style.transform = `scale(${scale.toFixed(4)})`;
        }

        const textEl = textLayerRefs.current[idx];
        if (textEl) {
          textEl.style.opacity = opacity.toFixed(3);
          textEl.style.pointerEvents = opacity > 0.5 ? 'auto' : 'none';
          const dy = prefersReducedMotion ? 0 : (0.5 - localP) * 18;
          textEl.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
        }

        const segEl = segFillRefs.current[idx];
        if (segEl) {
          segEl.style.transform = `scaleX(${localP.toFixed(4)})`;
        }
      });
    };

    applyProgress(0);

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          // User scroll always takes immediate interactive control
          setIsPlayingActiveVideo((playing) => (playing ? false : playing));
          applyProgress(self.progress);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, actProgressRefs]);

  // Interactive user-controlled playback for the active act's MP4 when toggled on
  useEffect(() => {
    const videoEl = inlineVideoRef.current;
    if (!videoEl) return;

    if (isPlayingActiveVideo) {
      videoEl.currentTime = 0;
      const p = videoEl.play();
      if (p !== undefined) {
        p.catch(() => setIsPlayingActiveVideo(false));
      }
    } else {
      videoEl.pause();
    }
  }, [isPlayingActiveVideo, activeActIndex]);

  const scrollToProgress = (targetProgress: number) => {
    setIsPlayingActiveVideo(false);
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + scrollable * clamp01(targetProgress),
      behavior: 'auto',
    });
  };

  const jumpToAct = (index: number) => {
    setIsPlayingActiveVideo(false);
    const act = CINEMA_ACTS[index];
    if (!act || !sectionRef.current) return;
    setPreloadUpToAct((prev) => Math.max(prev, index));
    const targetProgress = index === 0 ? 0.005 : act.rangeStart + 0.035;
    const rect = sectionRef.current.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, sectionRef.current.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const handleSliderScrub = (e: ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value) / 1000;
    scrollToProgress(val);
  };

  const scrollToSection = (id: string) => {
    setIsPlayingActiveVideo(false);
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  const activeAct = CINEMA_ACTS[activeActIndex];

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="Hotel Planet Scroll-Driven Cinema Showcase"
      className="relative w-full min-h-[680vh] bg-[#090807]"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Full-Cover Edge-to-Edge 4-Act Canvas Stack */}
        {CINEMA_ACTS.map((act, idx) => (
          <div
            key={act.id}
            ref={(el) => {
              actLayerRefs.current[idx] = el;
            }}
            aria-hidden={idx !== activeActIndex}
            className="absolute inset-0 h-full w-full will-change-[opacity,transform]"
            style={{ opacity: idx === 0 ? 1 : 0 }}
          >
            <ScrollSequenceCanvas
              frameFolder={act.video.frameFolder}
              frameCount={act.video.frameCount}
              poster={act.video.poster}
              alt={act.video.alt}
              progressRef={actProgressRefs[idx]}
              priority={idx === 0}
              preloadNow={idx <= preloadUpToAct}
              onFrameChange={(frameIdx) => {
                if (idx === activeActIndex) {
                  setFrameLabel(String(frameIdx + 1).padStart(3, '0'));
                }
              }}
              className="h-full w-full"
            />
          </div>
        ))}

        {/* Optional User-Controlled Real MP4 Video Playback Layer (when Play Active Act is pressed) */}
        {isPlayingActiveVideo && (
          <video
            ref={inlineVideoRef}
            key={activeAct.video.src}
            src={activeAct.video.src}
            poster={activeAct.video.poster}
            muted
            playsInline
            loop
            className="absolute inset-0 z-[5] h-full w-full object-cover"
          />
        )}

        {/* Lightweight Edge-Only Scrims — Keeps Center 75% of Video Bright & Unobstructed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-32 bg-gradient-to-b from-[#090807]/75 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[44vh] bg-gradient-to-t from-[#090807]/92 via-[#090807]/45 to-transparent"
        />

        {/* Minimal Lower-Third Editorial Text Overlay (Zero Center Clutter) */}
        <div className="relative z-20 mx-auto flex h-full max-w-7xl flex-col justify-end px-5 pb-6 sm:px-8 sm:pb-8">
          <div className="relative min-h-[155px] sm:min-h-[175px] mb-4 flex items-end">
            {CINEMA_ACTS.map((act, idx) => (
              <div
                key={act.id}
                ref={(el) => {
                  textLayerRefs.current[idx] = el;
                }}
                style={{ opacity: idx === 0 ? 1 : 0 }}
                className="absolute bottom-0 left-0 right-0 flex flex-col lg:flex-row lg:items-end justify-between gap-5 will-change-[opacity,transform]"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-2.5 text-[11px] sm:text-xs font-medium tracking-[0.2em] text-[#DFBE7D]">
                    <span className="tabular-nums">Act {act.num}</span>
                    <span aria-hidden="true">·</span>
                    <span>{act.eyebrow}</span>
                  </div>

                  {idx === 0 ? (
                    <h1 className="mt-2 font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight text-[#F3ECE0] leading-[1.06] text-balance">
                      {act.headline}
                    </h1>
                  ) : (
                    <h2 className="mt-2 font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-medium tracking-tight text-[#F3ECE0] leading-[1.08] text-balance">
                      {act.headline}
                    </h2>
                  )}

                  <p className="mt-2.5 text-sm sm:text-base text-[#F3ECE0]/85 leading-snug max-w-lg">
                    {act.subtitle}
                  </p>
                </div>

                {/* Compact Action Buttons on Act 01 & Act 04 */}
                {(idx === 0 || idx === 3) && (
                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => scrollToSection('reservation')}
                      className="min-h-[44px] bg-[#C9A461] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#090807] hover:bg-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {restaurantConfig.hero.primaryCta}
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollToSection('menu')}
                      className="min-h-[44px] border border-[#F3ECE0]/40 bg-[#090807]/60 px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#F3ECE0] hover:border-[#C9A461] hover:text-[#DFBE7D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {restaurantConfig.hero.secondaryCta}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Interactive 4-Act Scrubbing Dock */}
          <div className="space-y-3 border-t border-white/15 pt-3.5">
            {/* Interactive Scrubber Range Slider across all 4 acts */}
            <div className="relative flex items-center">
              <label htmlFor="cinema-scrub-slider" className="sr-only">
                Scrub across all four video chapters
              </label>
              <input
                ref={sliderRef}
                id="cinema-scrub-slider"
                type="range"
                min={0}
                max={1000}
                defaultValue={0}
                onChange={handleSliderScrub}
                className="w-full h-1.5 cursor-pointer appearance-none bg-white/15 accent-[#C9A461]"
              />
            </div>

            {/* 4-Act Progress Segments */}
            <div className="grid grid-cols-4 gap-2">
              {CINEMA_ACTS.map((act, idx) => {
                const isCurrent = idx === activeActIndex;
                return (
                  <button
                    key={act.id}
                    type="button"
                    onClick={() => jumpToAct(idx)}
                    className="group text-left cursor-pointer py-0.5"
                  >
                    <div className="h-[2px] w-full bg-white/15 overflow-hidden">
                      <div
                        ref={(el) => {
                          segFillRefs.current[idx] = el;
                        }}
                        className="h-full bg-[#C9A461] origin-left"
                        style={{ transform: 'scaleX(0)' }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] sm:text-xs">
                      <span
                        className={`truncate transition-colors ${
                          isCurrent
                            ? 'text-[#DFBE7D] font-medium'
                            : 'text-[#A89E8E] group-hover:text-[#F3ECE0]'
                        }`}
                      >
                        {act.num}. {act.shortLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Live Frame Telemetry & User Playback Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3 text-[#A89E8E] tabular-nums">
                <span className="text-[#DFBE7D]">
                  {activeAct.num}. {activeAct.shortLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {isPlayingActiveVideo
                    ? 'Playing Clip'
                    : `Frame ${frameLabel} / ${activeAct.video.frameCount}`}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlayingActiveVideo((prev) => !prev)}
                  className="inline-flex min-h-[36px] items-center gap-2 border border-white/20 bg-[#090807]/80 px-3.5 py-1.5 text-xs text-[#F3ECE0]/90 hover:border-[#C9A461] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isPlayingActiveVideo ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-[#C9A461]" />
                      <span>Return to Scroll Scrub</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-[#C9A461]" />
                      <span>Play Act {activeAct.num}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('story')}
                  className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 text-xs tracking-[0.14em] text-[#DFBE7D] hover:text-[#F3ECE0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Continue Below</span>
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
