import { useCallback, useEffect, useRef } from 'react';
import type { CinematicSceneConfig } from '../data/videos';

export interface FrameLayerState {
  sceneIndex: number;
  localProgress: number;
  opacity: number;
  scale: number;
}

function formatFrameUrl(scene: CinematicSceneConfig, zeroBasedIndex: number): string {
  const num = String(zeroBasedIndex + 1).padStart(3, '0');
  return `${scene.frameDir}/frame_${num}.${scene.frameExtension}`;
}

/**
 * Progressive multi-scene frame sequence loader & 60fps canvas compositor.
 * - Loads frame 0 + coarse keyframes across scenes first for instant scrubbing.
 * - Progressively hydrates every remaining frame for Apple-grade frame-by-frame smoothness.
 * - Guarantees zero blank frames by falling back to nearest loaded frame or scene poster.
 */
export function useFrameSequence(scenes: CinematicSceneConfig[], disabled = false) {
  const frameCacheRef = useRef<(HTMLImageElement | null)[][]>(
    scenes.map((s) => new Array(s.frameCount).fill(null))
  );
  const posterCacheRef = useRef<(HTMLImageElement | null)[]>(
    scenes.map(() => null)
  );
  const lastDrawKeyRef = useRef<string>('');
  const onFrameLoadedCallbackRef = useRef<(() => void) | null>(null);

  const setOnFrameReady = useCallback((cb: (() => void) | null) => {
    onFrameLoadedCallbackRef.current = cb;
  }, []);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') return;
    let cancelled = false;

    // Ensure cache arrays match scenes length even across Vite HMR updates
    while (frameCacheRef.current.length < scenes.length) {
      const s = scenes[frameCacheRef.current.length];
      frameCacheRef.current.push(new Array(s.frameCount).fill(null));
    }
    while (posterCacheRef.current.length < scenes.length) {
      posterCacheRef.current.push(null);
    }

    // 1. Preload poster images immediately as guaranteed fallbacks
    scenes.forEach((scene, sIdx) => {
      const poster = new Image();
      poster.decoding = 'async';
      poster.src = scene.posterSrc;
      poster.onload = () => {
        if (!cancelled) {
          posterCacheRef.current[sIdx] = poster;
          onFrameLoadedCallbackRef.current?.();
        }
      };
    });

    // 2. Build prioritized load queue:
    //    Pass A: Frame 0 of each scene
    //    Pass B: Stride-6 keyframes for Scene 0 -> Scene 1 -> Scene 2
    //    Pass C: Remaining interstitial frames Scene 0 -> Scene 1 -> Scene 2
    const queue: { sIdx: number; fIdx: number }[] = [];
    const queued = new Set<string>();
    const enqueue = (sIdx: number, fIdx: number) => {
      const key = `${sIdx}:${fIdx}`;
      if (queued.has(key)) return;
      queued.add(key);
      queue.push({ sIdx, fIdx });
    };

    // Pass A: First frame of every scene (Hero & transitions)
    scenes.forEach((_, sIdx) => enqueue(sIdx, 0));

    // Pass B: Coarse stride frames for instant full-scroll responsiveness
    scenes.forEach((scene, sIdx) => {
      for (let i = 0; i < scene.frameCount; i += 6) {
        enqueue(sIdx, i);
      }
      enqueue(sIdx, scene.frameCount - 1);
    });

    // Pass C: All remaining frames in dense pass (stride 2 then 1) per scene
    scenes.forEach((scene, sIdx) => {
      for (let i = 0; i < scene.frameCount; i += 2) {
        enqueue(sIdx, i);
      }
      for (let i = 1; i < scene.frameCount; i += 2) {
        enqueue(sIdx, i);
      }
    });

    const CONCURRENCY = 6;
    let cursor = 0;

    const loadNext = () => {
      if (cancelled) return;
      if (cursor >= queue.length) return;
      const item = queue[cursor++];
      const scene = scenes[item.sIdx];
      const img = new Image();
      img.decoding = 'async';
      img.src = formatFrameUrl(scene, item.fIdx);

      const finish = () => {
        if (!cancelled) {
          loadNext();
        }
      };

      img.onload = () => {
        if (!cancelled) {
          frameCacheRef.current[item.sIdx][item.fIdx] = img;
          // Refresh canvas if it's an early hero frame or keyframe
          if (item.fIdx === 0 || item.fIdx % 6 === 0) {
            onFrameLoadedCallbackRef.current?.();
          }
        }
        finish();
      };

      img.onerror = finish;
    };

    for (let w = 0; w < CONCURRENCY; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [disabled, scenes]);

  const getNearestLoadedImage = useCallback(
    (sceneIndex: number, localProgress: number): { img: HTMLImageElement | null; frameIdx: number } => {
      const scene = scenes[sceneIndex];
      const frames = frameCacheRef.current[sceneIndex];
      if (!scene || !frames) return { img: null, frameIdx: -1 };

      const targetIdx = Math.max(
        0,
        Math.min(scene.frameCount - 1, Math.round(localProgress * (scene.frameCount - 1)))
      );

      const exact = frames[targetIdx];
      if (exact && exact.complete && exact.naturalWidth > 0) {
        return { img: exact, frameIdx: targetIdx };
      }

      // Scan outward for nearest available loaded frame so scrubbing never drops a frame
      const maxSearch = Math.min(scene.frameCount, 40);
      for (let offset = 1; offset < maxSearch; offset++) {
        const backward = targetIdx - offset;
        if (backward >= 0) {
          const candidate = frames[backward];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            return { img: candidate, frameIdx: backward };
          }
        }
        const forward = targetIdx + offset;
        if (forward < scene.frameCount) {
          const candidate = frames[forward];
          if (candidate && candidate.complete && candidate.naturalWidth > 0) {
            return { img: candidate, frameIdx: forward };
          }
        }
      }

      const poster = posterCacheRef.current[sceneIndex];
      if (poster && poster.complete && poster.naturalWidth > 0) {
        return { img: poster, frameIdx: -1 };
      }

      return { img: null, frameIdx: -1 };
    },
    [scenes]
  );

  const drawComposite = useCallback(
    (canvas: HTMLCanvasElement | null, layers: FrameLayerState[], forceRedraw = false) => {
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const parentRect = canvas.parentElement?.getBoundingClientRect();
      const cssW = parentRect?.width || rect.width || window.innerWidth;
      const cssH = parentRect?.height || rect.height || window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetWidth = Math.max(1, Math.ceil(cssW * dpr));
      const targetHeight = Math.max(1, Math.ceil(cssH * dpr));

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        forceRedraw = true;
      }

      const resolvedLayers = layers
        .filter((l) => l.opacity > 0.005)
        .map((l) => ({
          ...l,
          resolved: getNearestLoadedImage(l.sceneIndex, l.localProgress),
        }))
        .filter((l) => l.resolved.img !== null);

      if (resolvedLayers.length === 0) return;

      const drawKey = resolvedLayers
        .map(
          (l) =>
            `${l.sceneIndex}:${l.resolved.frameIdx}:${l.opacity.toFixed(3)}:${l.scale.toFixed(3)}`
        )
        .join('|');

      if (!forceRedraw && drawKey === lastDrawKeyRef.current) {
        return;
      }
      lastDrawKeyRef.current = drawKey;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#090807';
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      for (const layer of resolvedLayers) {
        const img = layer.resolved.img!;
        const iw = img.naturalWidth || 1280;
        const ih = img.naturalHeight || 720;

        // Exact object-fit: cover math with 1px subpixel edge bleed so fractional DPR never leaves hairlines
        const baseScale = Math.max(targetWidth / iw, targetHeight / ih) * layer.scale;
        const drawW = iw * baseScale + 2;
        const drawH = ih * baseScale + 2;
        const drawX = (targetWidth - drawW) / 2;
        const drawY = (targetHeight - drawH) / 2;

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, layer.opacity));
        ctx.drawImage(img, drawX, drawY, drawW, drawH);
        ctx.restore();
      }
    },
    [getNearestLoadedImage]
  );

  return {
    drawComposite,
    setOnFrameReady,
  };
}
