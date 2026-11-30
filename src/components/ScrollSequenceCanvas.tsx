import { MutableRefObject, useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface ScrollSequenceCanvasProps {
  /** Base folder path containing frame_001.webp .. frame_NNN.webp */
  frameFolder: string;
  frameCount: number;
  poster: string;
  alt: string;
  /** Scroll progress from 0 to 1 (used when progressRef is not provided) */
  progress?: number;
  /** High-frequency progress ref (0..1) updated directly by GSAP ScrollTrigger without React re-renders */
  progressRef?: MutableRefObject<number>;
  /** Load immediately on initial mount (use only for Act 1) */
  priority?: boolean;
  /** Trigger preloading programmatically ahead of crossfade */
  preloadNow?: boolean;
  /** Optional subtle scale multiplier */
  scale?: number;
  className?: string;
  onFrameChange?: (currentFrameIndex: number, loadedCount: number) => void;
}

function getFrameUrl(folder: string, indexZeroBased: number): string {
  const num = String(indexZeroBased + 1).padStart(3, '0');
  return `${folder}/frame_${num}.webp`;
}

export function ScrollSequenceCanvas({
  frameFolder,
  frameCount,
  poster,
  alt,
  progress = 0,
  progressRef,
  priority = false,
  preloadNow = false,
  scale = 1,
  className = '',
  onFrameChange,
}: ScrollSequenceCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(Array(frameCount).fill(null));
  const localProgressRef = useRef<number>(progress);
  const currentFrameRef = useRef<number>(0);
  const lastDrawnIndexRef = useRef<number>(-1);
  const loadedCountRef = useRef<number>(0);
  const rafIdRef = useRef<number | null>(null);
  const onFrameChangeRef = useRef(onFrameChange);
  onFrameChangeRef.current = onFrameChange;

  const [shouldLoad, setShouldLoad] = useState<boolean>(priority || preloadNow);
  const [hasFirstFrame, setHasFirstFrame] = useState<boolean>(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    localProgressRef.current = progress;
  }, [progress]);

  // Proximity or programmatic lazy-load trigger
  useEffect(() => {
    if (priority || preloadNow) {
      setShouldLoad(true);
      return;
    }
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '1000px 0px', threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [priority, preloadNow]);

  // Progressive 2-pass WebP frame preloader (coarse keyframes first, then dense in-betweens)
  useEffect(() => {
    if (!shouldLoad) return;

    let cancelled = false;
    framesRef.current = Array(frameCount).fill(null);
    loadedCountRef.current = 0;

    const coarse: number[] = [];
    const fine: number[] = [];
    for (let i = 0; i < frameCount; i++) {
      if (i === 0 || i === frameCount - 1 || i % 5 === 0) {
        coarse.push(i);
      } else {
        fine.push(i);
      }
    }
    const queue = [...coarse, ...fine];
    let cursor = 0;
    const CONCURRENCY = priority ? 8 : 6;

    const loadIndex = (idx: number): Promise<void> =>
      new Promise((resolve) => {
        if (cancelled) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          if (!cancelled) {
            framesRef.current[idx] = img;
            loadedCountRef.current += 1;
            if (idx === 0 || loadedCountRef.current === 1) {
              setHasFirstFrame(true);
            }
            lastDrawnIndexRef.current = -1; // allow immediate upgrade if viewing near this frame
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(frameFolder, idx);
      });

    const worker = async () => {
      while (!cancelled && cursor < queue.length) {
        const nextIdx = queue[cursor++];
        if (nextIdx !== undefined) {
          await loadIndex(nextIdx);
        }
      }
    };

    for (let w = 0; w < CONCURRENCY; w++) {
      void worker();
    }

    return () => {
      cancelled = true;
    };
  }, [shouldLoad, frameFolder, frameCount, priority]);

  // Resize canvas crisply to full container dimensions
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        lastDrawnIndexRef.current = -1;
      }
    };

    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  // Smooth rAF frame-interpolation & full-cover canvas draw loop
  useEffect(() => {
    if (!shouldLoad) return;

    const drawNearestFrame = (desiredIdx: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { alpha: false });
      if (!ctx) return;

      const frames = framesRef.current;
      let chosen: HTMLImageElement | null = frames[desiredIdx] ?? null;
      let chosenIdx = desiredIdx;

      if (!chosen) {
        for (let offset = 1; offset < frameCount; offset++) {
          if (desiredIdx - offset >= 0 && frames[desiredIdx - offset]) {
            chosen = frames[desiredIdx - offset];
            chosenIdx = desiredIdx - offset;
            break;
          }
          if (desiredIdx + offset < frameCount && frames[desiredIdx + offset]) {
            chosen = frames[desiredIdx + offset];
            chosenIdx = desiredIdx + offset;
            break;
          }
        }
      }

      if (!chosen || !chosen.naturalWidth) return;
      if (lastDrawnIndexRef.current === chosenIdx) return;

      lastDrawnIndexRef.current = chosenIdx;
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = chosen.naturalWidth;
      const ih = chosen.naturalHeight;

      // Full edge-to-edge object-cover math
      const canvasAspect = cw / ch;
      const imgAspect = iw / ih;
      let sx = 0;
      let sy = 0;
      let sw = iw;
      let sh = ih;

      if (imgAspect > canvasAspect) {
        sw = ih * canvasAspect;
        sx = (iw - sw) * 0.5;
      } else {
        sh = iw / canvasAspect;
        sy = (ih - sh) * 0.5;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(chosen, sx, sy, sw, sh, 0, 0, cw, ch);
      onFrameChangeRef.current?.(chosenIdx, loadedCountRef.current);
    };

    const tick = () => {
      if (prefersReducedMotion) {
        drawNearestFrame(0);
      } else {
        const rawProgress = progressRef ? progressRef.current : localProgressRef.current;
        const clamped = Math.max(0, Math.min(1, rawProgress));
        const target = clamped * Math.max(0, frameCount - 1);
        const diff = target - currentFrameRef.current;

        if (Math.abs(diff) < 0.04) {
          currentFrameRef.current = target;
        } else {
          currentFrameRef.current += diff * 0.2;
        }

        const desiredIdx = Math.max(
          0,
          Math.min(frameCount - 1, Math.round(currentFrameRef.current))
        );
        drawNearestFrame(desiredIdx);
      }
      rafIdRef.current = requestAnimationFrame(tick);
    };

    rafIdRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [shouldLoad, frameCount, prefersReducedMotion, progressRef]);

  return (
    <div ref={containerRef} className={`relative w-full h-full overflow-hidden bg-[#090807] ${className}`}>
      <img
        src={poster}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
          hasFirstFrame ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      />
      <canvas
        ref={canvasRef}
        aria-label={alt}
        role="img"
        style={{ transform: scale !== 1 ? `scale(${scale.toFixed(4)})` : undefined }}
        className="absolute inset-0 block h-full w-full will-change-transform"
      />
    </div>
  );
}
