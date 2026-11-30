import { useEffect, useRef, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface ScrubbedVideoProps {
  src: string;
  poster: string;
  alt: string;
  /** Progress between 0 and 1 when mode is 'scrub' */
  progress?: number;
  /** 'scrub' seeks currentTime from progress; 'ambient' plays muted inline when visible */
  mode?: 'scrub' | 'ambient';
  /** Load immediately on mount (only for above-the-fold hero) */
  priority?: boolean;
  className?: string;
  videoClassName?: string;
  onReadyStateChange?: (ready: boolean) => void;
  /** Optional interactive manual playback override */
  manualPlaying?: boolean;
}

export function ScrubbedVideo({
  src,
  poster,
  alt,
  progress = 0,
  mode = 'scrub',
  priority = false,
  className = '',
  videoClassName = '',
  onReadyStateChange,
  manualPlaying,
}: ScrubbedVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const pendingTimeRef = useRef<number | null>(null);
  const rafSeekRef = useRef<number | null>(null);

  const [shouldLoad, setShouldLoad] = useState<boolean>(priority);
  const [isVisible, setIsVisible] = useState<boolean>(priority);
  const [isReady, setIsReady] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  const prefersReducedMotion = usePrefersReducedMotion();

  // Lazy load video source as section approaches viewport (prevent loading all 4 videos at once)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin: '500px 0px', threshold: 0.01 }
    );

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '80px 0px', threshold: 0.05 }
    );

    if (!priority) {
      loadObserver.observe(el);
    }
    visibilityObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, [priority]);

  // Handle video metadata & ready state
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const markReady = () => {
      setIsReady(true);
      onReadyStateChange?.(true);
    };

    const handleError = () => {
      setHasError(true);
      onReadyStateChange?.(false);
    };

    const handleSeeked = () => {
      if (pendingTimeRef.current !== null && !video.seeking) {
        const nextTarget = pendingTimeRef.current;
        pendingTimeRef.current = null;
        if (Math.abs(video.currentTime - nextTarget) > 0.04) {
          video.currentTime = nextTarget;
        }
      }
    };

    if (video.readyState >= 2) {
      markReady();
    }

    video.addEventListener('loadeddata', markReady);
    video.addEventListener('canplay', markReady);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('error', handleError);

    return () => {
      video.removeEventListener('loadeddata', markReady);
      video.removeEventListener('canplay', markReady);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('error', handleError);
    };
  }, [shouldLoad, onReadyStateChange]);

  // Pause when off-screen or handle ambient playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad || hasError) return;

    if (prefersReducedMotion && !manualPlaying) {
      video.pause();
      return;
    }

    const shouldPlayAmbient =
      manualPlaying === true || (mode === 'ambient' && isVisible && manualPlaying !== false);

    if (shouldPlayAmbient) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay may be restricted by browser battery-saver; poster remains visible gracefully
        });
      }
    } else {
      if (!video.paused) {
        video.pause();
      }
    }
  }, [shouldLoad, isVisible, mode, manualPlaying, prefersReducedMotion, hasError]);

  // Scroll-scrubbed seeking with seek-queue guard
  useEffect(() => {
    const video = videoRef.current;
    if (
      !video ||
      !shouldLoad ||
      hasError ||
      mode !== 'scrub' ||
      manualPlaying === true ||
      prefersReducedMotion
    ) {
      return;
    }

    if (!Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const clampedProgress = Math.max(0, Math.min(1, progress));
    const maxSafeTime = Math.max(0, video.duration - 0.06);
    const targetTime = clampedProgress * maxSafeTime;

    if (Math.abs(video.currentTime - targetTime) < 0.035) {
      return;
    }

    if (rafSeekRef.current !== null) {
      cancelAnimationFrame(rafSeekRef.current);
    }

    rafSeekRef.current = requestAnimationFrame(() => {
      if (!video) return;
      if (video.seeking) {
        pendingTimeRef.current = targetTime;
      } else {
        try {
          video.currentTime = targetTime;
        } catch {
          // Ignore transient Safari/mobile seek lock before full buffer
        }
      }
    });

    return () => {
      if (rafSeekRef.current !== null) {
        cancelAnimationFrame(rafSeekRef.current);
      }
    };
  }, [progress, shouldLoad, mode, manualPlaying, prefersReducedMotion, hasError]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden bg-[#090807] ${className}`}>
      {/* Poster still until video frame is ready or when reduced-motion / error */}
      <img
        src={poster}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          isReady && !hasError ? 'opacity-0 pointer-events-none' : 'opacity-100'
        } ${videoClassName}`}
      />

      {shouldLoad && !hasError && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          loop={mode === 'ambient' || manualPlaying === true}
          preload="metadata"
          aria-label={alt}
          className={`h-full w-full object-cover transition-opacity duration-700 ${
            isReady ? 'opacity-100' : 'opacity-0'
          } ${videoClassName}`}
        />
      )}
    </div>
  );
}
