import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CINEMATIC_CONFIG } from '../../data/videos';
import { useFrameSequence, type FrameLayerState } from '../../hooks/useFrameSequence';
import { ensureGsapRegistered, prefersReducedMotion, ScrollTrigger } from '../../lib/gsap';
import { ChaiSteamSeal } from './ChaiSteamSeal';
import { CinematicHero, type CinematicHeroHandle } from './CinematicHero';
import { CinematicOverlay, type CinematicOverlayHandle } from './CinematicOverlay';
import { CinematicProgress } from './CinematicProgress';
import { ScrollVideoScene, type ScrollVideoSceneHandle } from './ScrollVideoScene';
import { VideoPreloader } from './VideoPreloader';

export function CinematicVideoSequence() {
  const scenes = CINEMATIC_CONFIG.scenes;
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const heroRef = useRef<CinematicHeroHandle | null>(null);
  const sceneRefs = useRef<(ScrollVideoSceneHandle | null)[]>([]);
  const overlayRefs = useRef<(CinematicOverlayHandle | null)[]>([]);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const barContainerRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const latestProgressRef = useRef(0);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isHeroPhase, setIsHeroPhase] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sceneRanges = useMemo(() => {
    const totalWeight = scenes.reduce((sum, s) => sum + s.scrollWeight, 0);
    let cursor = 0;
    return scenes.map((s) => {
      const span = s.scrollWeight / totalWeight;
      const start = cursor;
      const end = cursor + span;
      cursor = end;
      return { start, end, span };
    });
  }, [scenes]);

  useEffect(() => {
    const checkMotion = () => setReducedMotion(prefersReducedMotion());
    checkMotion();
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    mq.addEventListener('change', checkMotion);
    return () => mq.removeEventListener('change', checkMotion);
  }, []);

  const { drawComposite, setOnFrameReady } = useFrameSequence(scenes, reducedMotion);

  const applyProgress = useCallback(
    (globalProgress: number, forceRedraw = false) => {
      const p = Math.max(0, Math.min(1, globalProgress));
      latestProgressRef.current = p;

      const halfOverlap =
        (CINEMATIC_CONFIG.transitionOverlap / scenes.length) * 0.5;

      // Update subtle top hairline progress scale imperatively at 60fps
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }

      // Hero prelude occupies [0 .. 0.18] over opening scroll frames of CHAI_VID_01
      const heroEnd = 0.18;
      if (p <= heroEnd) {
        const heroFade = Math.max(0, 1 - p / heroEnd);
        heroRef.current?.updateHeroOverlay(heroFade, -(1 - heroFade) * 26);
      } else {
        heroRef.current?.updateHeroOverlay(0, -26);
      }

      const heroFlag = p < 0.14;
      setIsHeroPhase((prev) => (prev === heroFlag ? prev : heroFlag));

      let currentActive = 0;
      const layers: FrameLayerState[] = [];

      scenes.forEach((_, idx) => {
        const { start, end, span } = sceneRanges[idx];
        const extendedStart = idx === 0 ? 0 : Math.max(0, start - halfOverlap);
        const extendedEnd =
          idx === scenes.length - 1 ? 1 : Math.min(1, end + halfOverlap);

        const rawLocal =
          (p - extendedStart) / Math.max(0.0001, extendedEnd - extendedStart);
        const localProgress = Math.max(0, Math.min(1, rawLocal));

        // Scene 0 stays opaque underneath while Scene 1 fades in above;
        // Scene 1 stays opaque underneath while Scene 2 fades in above -> zero black flash.
        let layerOpacity = 0;
        if (idx === 0) {
          layerOpacity = 1;
        } else {
          const fadeStart = start - halfOverlap;
          const fadeEnd = start + halfOverlap;
          if (p <= fadeStart) {
            layerOpacity = 0;
          } else if (p >= fadeEnd) {
            layerOpacity = 1;
          } else {
            layerOpacity = (p - fadeStart) / Math.max(0.0001, fadeEnd - fadeStart);
          }
        }

        const scale = 1;
        sceneRefs.current[idx]?.updateFrame(localProgress, layerOpacity, scale);
        layers.push({
          sceneIndex: idx,
          localProgress,
          opacity: layerOpacity,
          scale,
        });

        if (p >= start - halfOverlap * 0.25) {
          currentActive = idx;
        }

        // Editorial overlay timing:
        // Scene 01 enters only after the extended Hero Prelude clears (~17% scroll)
        const overlayStart = idx === 0 ? 0.17 : start;
        const overlaySpan = idx === 0 ? end - 0.17 : span;
        const sceneCenterProgress =
          (p - overlayStart) / Math.max(0.0001, overlaySpan);

        let textOpacity = 0;
        let textY = 24;

        if (sceneCenterProgress >= 0 && sceneCenterProgress <= 1.03) {
          if (sceneCenterProgress < 0.2) {
            const t = sceneCenterProgress / 0.2;
            textOpacity = t;
            textY = (1 - t) * 24;
          } else if (sceneCenterProgress > 0.8 && idx < scenes.length - 1) {
            const t = Math.max(0, (1.03 - sceneCenterProgress) / 0.23);
            textOpacity = t;
            textY = -(1 - t) * 18;
          } else {
            textOpacity = 1;
            textY = 0;
          }
        }

        if (idx === scenes.length - 1 && p > 0.96) {
          textOpacity = 1;
          textY = 0;
        }

        overlayRefs.current[idx]?.updateOverlay(textOpacity, textY);
      });

      drawComposite(canvasRef.current, layers, forceRedraw);
      setActiveSceneIndex((prev) => (prev === currentActive ? prev : currentActive));
    },
    [drawComposite, sceneRanges, scenes]
  );

  // Redraw immediately when early hero/keyframe frames finish hydrating
  useEffect(() => {
    setOnFrameReady(() => {
      applyProgress(latestProgressRef.current, true);
    });
    return () => setOnFrameReady(null);
  }, [applyProgress, setOnFrameReady]);

  // Show fixed bottom progress bar only while scrolling within the pinned cinematic film
  useEffect(() => {
    const onScroll = () => {
      if (!barContainerRef.current || !wrapperRef.current) return;
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const isWithinCinematic =
        wrapperRect.top <= 40 && wrapperRect.bottom >= window.innerHeight - 4;
      if (isWithinCinematic) {
        barContainerRef.current.style.opacity = '1';
        barContainerRef.current.style.transform = 'translateY(0)';
        barContainerRef.current.style.pointerEvents = 'auto';
      } else {
        barContainerRef.current.style.opacity = '0';
        barContainerRef.current.style.transform = 'translateY(100%)';
        barContainerRef.current.style.pointerEvents = 'none';
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (reducedMotion || !wrapperRef.current || !stageRef.current) return;

    const gsap = ensureGsapRegistered();
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        {
          isDesktop: '(min-width: 1024px)',
          isTablet: '(min-width: 640px) and (max-width: 1023px)',
          isMobile: '(max-width: 639px)',
        },
        (context) => {
          const conditions = context.conditions as {
            isDesktop?: boolean;
            isTablet?: boolean;
            isMobile?: boolean;
          };

          const scrollVh = conditions.isDesktop
            ? CINEMATIC_CONFIG.totalScrollVhDesktop
            : conditions.isTablet
            ? CINEMATIC_CONFIG.totalScrollVhTablet
            : CINEMATIC_CONFIG.totalScrollVhMobile;

          if (wrapperRef.current) {
            wrapperRef.current.style.height = `calc(100dvh + ${scrollVh}vh)`;
          }

          const st = ScrollTrigger.create({
            trigger: wrapperRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              applyProgress(self.progress);
            },
            onRefresh: (self) => {
              applyProgress(self.progress, true);
            },
          });

          scrollTriggerRef.current = st;
          applyProgress(st.progress, true);
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            applyProgress(st.progress, true);
          });
        }
      );
    }, wrapperRef);

    const handleResize = () => {
      ScrollTrigger.refresh();
      applyProgress(latestProgressRef.current, true);
    };
    window.addEventListener('resize', handleResize);
    const resizeObserver = new ResizeObserver(() => {
      applyProgress(latestProgressRef.current, true);
    });
    if (stageRef.current) {
      resizeObserver.observe(stageRef.current);
    }
    if (canvasRef.current) {
      resizeObserver.observe(canvasRef.current);
    }

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleResize);
      scrollTriggerRef.current = null;
      if (wrapperRef.current) {
        wrapperRef.current.style.height = '';
      }
      mm.revert();
      ctx.revert();
    };
  }, [applyProgress, reducedMotion]);

  const scrollToProgress = useCallback((targetProgress: number) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const targetY = st.start + (st.end - st.start) * targetProgress;
    window.scrollTo({
      top: targetY,
      behavior: 'smooth',
    });
  }, []);

  const handleDiscoverStory = useCallback(() => {
    document.getElementById('our-story')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  if (reducedMotion) {
    const active = scenes[activeSceneIndex];
    return (
      <section
        id="home"
        aria-label="Cinematic Chai Story"
        className="relative z-20 h-[100dvh] w-full overflow-hidden bg-[#090807]"
      >
        <img
          src={active.posterSrc}
          alt={active.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/65 via-[#090807]/25 to-transparent" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-[18] h-16 w-28"
          style={{
            background:
              'radial-gradient(ellipse at bottom right, rgba(9,8,7,0.98) 0%, rgba(9,8,7,0.72) 48%, rgba(9,8,7,0) 78%)',
          }}
        />
        <ChaiSteamSeal />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-between px-6 pt-28 pb-12 sm:px-10 lg:px-14">
          <div className="my-auto max-w-2xl">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              {active.chapterLabel}
            </p>
            <h1 className="font-serif text-4xl font-medium text-[#F5EBDD] sm:text-6xl">
              NOT JUST TEA. <span className="text-[#D6AE70]">IT&apos;S AN EXPERIENCE.</span>
            </h1>
            <p className="mt-4 max-w-md text-base text-[#F5EBDD]/90">
              {active.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {scenes.map((scene, idx) => (
              <button
                key={scene.id}
                type="button"
                onClick={() => setActiveSceneIndex(idx)}
                className={`border px-4 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                  idx === activeSceneIndex
                    ? 'border-[#D6AE70] bg-[#D6AE70] text-[#090807]'
                    : 'border-[#D6AE70]/25 bg-[#090807]/65 text-[#F5EBDD] hover:border-[#D6AE70]'
                }`}
              >
                0{idx + 1}. {scene.title}
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      ref={wrapperRef}
      aria-label="Interactive Cinematic Experience"
      className="relative z-20 w-full bg-[#090807]"
    >
      <div id="cinematic-sequence" className="sr-only" aria-hidden="true" />
      <VideoPreloader
        scenes={scenes}
        activeSceneIndex={activeSceneIndex}
        disabled={reducedMotion}
      />

      {/* Full-Viewport Sticky Stage starting right at y = 0 (always 100% width x 100dvh height) */}
      <div
        ref={stageRef}
        className="sticky top-0 left-0 h-[100dvh] w-full overflow-hidden bg-[#090807]"
      >
        {/* Guaranteed instant visual backdrop prior to first canvas draw */}
        <img
          src={scenes[0].posterSrc}
          alt="Floating glass of Indian masala chai"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Synchronized HTML5 Video API layers (active + next scene) */}
        {scenes.map((scene, idx) => (
          <ScrollVideoScene
            key={scene.id}
            ref={(el) => {
              sceneRefs.current[idx] = el;
            }}
            scene={scene}
            shouldLoad={Math.abs(idx - activeSceneIndex) <= 1}
            isInitiallyVisible={idx === 0}
            zIndex={idx + 1}
            reducedMotion={reducedMotion}
          />
        ))}

        {/* High-FPS Apple-style Scrubbed Frame Canvas */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 z-10 block h-full w-full object-cover"
        />

        {/* Subtle Left-Only Editorial Legibility Feather + Corner Mark Mask */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] bg-gradient-to-r from-[#090807]/55 via-[#090807]/15 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 z-[18] h-16 w-28"
          style={{
            background:
              'radial-gradient(ellipse at bottom right, rgba(9,8,7,0.98) 0%, rgba(9,8,7,0.72) 48%, rgba(9,8,7,0) 78%)',
          }}
        />

        {/* Animated Steaming Chai Seal covering the bottom-right video watermark */}
        <ChaiSteamSeal />

        {/* Opening Hero Prelude (visible at y = 0, glides out on initial scroll) */}
        <CinematicHero
          ref={heroRef}
          onExploreExperience={() => scrollToProgress(0.22)}
          onDiscoverStory={handleDiscoverStory}
        />

        {/* Synchronized Scene Editorial Overlays */}
        {scenes.map((scene, idx) => (
          <CinematicOverlay
            key={`overlay-${scene.id}`}
            ref={(el) => {
              overlayRefs.current[idx] = el;
            }}
            scene={scene}
            isInitiallyVisible={false}
          />
        ))}
      </div>

      {/* Minimal, Elegant Fixed-Position Bottom Viewport Progress Bar */}
      <CinematicProgress
        scenes={scenes}
        activeSceneIndex={activeSceneIndex}
        isHeroPhase={isHeroPhase}
        progressFillRef={progressFillRef}
        barContainerRef={barContainerRef}
        onSelectChapter={scrollToProgress}
      />
    </section>
  );
}
