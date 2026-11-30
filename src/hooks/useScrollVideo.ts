import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseScrollVideoOptions {
  /** Normalized progress between 0 and 1 for this scene */
  progress: number;
  /** Whether this video should actively decode and preload */
  shouldLoad: boolean;
  /** Trim start in seconds */
  startTime?: number;
  /** Trim end in seconds */
  endTime?: number;
  /** Skip scrubbing when reduced motion or fallback mode is active */
  disabled?: boolean;
}

export interface UseScrollVideoReturn {
  videoRef: React.RefObject<HTMLVideoElement | null>;
  isReady: boolean;
  hasError: boolean;
  duration: number;
  seekToProgress: (normalizedProgress: number) => void;
}

/**
 * Synchronizes an HTML5 <video> element's currentTime to normalized scroll progress [0..1].
 * - Waits for video metadata before seeking.
 * - Throttles seeks with requestAnimationFrame and prevents decoder queue congestion.
 * - Supports bidirectional (forward and reverse) scrubbing and clean teardown.
 */
export function useScrollVideo({
  progress,
  shouldLoad,
  startTime = 0,
  endTime,
  disabled = false,
}: UseScrollVideoOptions): UseScrollVideoReturn {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [duration, setDuration] = useState(0);

  const rafIdRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number | null>(null);
  const isSeekingRef = useRef(false);
  const latestProgressRef = useRef(progress);
  latestProgressRef.current = progress;

  const computeTargetTime = useCallback(
    (normalized: number, mediaDuration: number) => {
      if (!Number.isFinite(mediaDuration) || mediaDuration <= 0) return 0;
      const safeStart = Math.max(0, Math.min(startTime, mediaDuration - 0.2));
      const safeEnd =
        typeof endTime === 'number'
          ? Math.max(safeStart + 0.1, Math.min(endTime, mediaDuration - 0.04))
          : mediaDuration - 0.04;
      const clamped = Math.max(0, Math.min(1, normalized));
      return safeStart + clamped * (safeEnd - safeStart);
    },
    [startTime, endTime]
  );

  const flushSeek = useCallback(() => {
    rafIdRef.current = null;
    const video = videoRef.current;
    if (!video || disabled || !shouldLoad) return;
    if (video.readyState < 1 || !Number.isFinite(video.duration) || video.duration <= 0) {
      return;
    }

    const desired = computeTargetTime(latestProgressRef.current, video.duration);
    targetTimeRef.current = desired;

    // Prevent decoder stalls by skipping sub-frame deltas or overlapping active seeks
    if (isSeekingRef.current || Math.abs(video.currentTime - desired) < 0.02) {
      return;
    }

    try {
      isSeekingRef.current = true;
      video.currentTime = desired;
    } catch {
      isSeekingRef.current = false;
    }
  }, [computeTargetTime, disabled, shouldLoad]);

  const seekToProgress = useCallback(
    (normalizedProgress: number) => {
      latestProgressRef.current = normalizedProgress;
      if (disabled || !shouldLoad) return;
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(flushSeek);
      }
    },
    [disabled, flushSeek, shouldLoad]
  );

  // Sync whenever prop `progress` changes
  useEffect(() => {
    seekToProgress(progress);
  }, [progress, seekToProgress]);

  // Attach HTML5 video lifecycle listeners with proper cleanup
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleLoadedMetadata = () => {
      if (Number.isFinite(video.duration) && video.duration > 0) {
        setDuration(video.duration);
      }
      setIsReady(true);
      setHasError(false);
      // Ensure no unwanted autoplay
      if (!video.paused) {
        video.pause();
      }
      // Apply queued initial progress position cleanly
      const initialTarget = computeTargetTime(latestProgressRef.current, video.duration || 7.9);
      try {
        video.currentTime = initialTarget;
      } catch {
        // Browser will allow seek on canplay
      }
    };

    const handleCanPlay = () => {
      setIsReady(true);
      if (!video.paused) {
        video.pause();
      }
      flushSeek();
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      const desired = targetTimeRef.current;
      if (
        desired !== null &&
        Math.abs(video.currentTime - desired) > 0.045 &&
        rafIdRef.current === null
      ) {
        rafIdRef.current = window.requestAnimationFrame(flushSeek);
      }
    };

    const handlePlayAttempt = () => {
      // Strictly prevent unwanted autoplay during scroll scrubbing
      if (!video.paused) {
        video.pause();
      }
    };

    const handleError = () => {
      setHasError(true);
      setIsReady(false);
      isSeekingRef.current = false;
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('canplay', handleCanPlay);
    video.addEventListener('seeked', handleSeeked);
    video.addEventListener('play', handlePlayAttempt);
    video.addEventListener('error', handleError);

    // If metadata was already cached before listener attachment
    if (video.readyState >= 1) {
      handleLoadedMetadata();
    }

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('canplay', handleCanPlay);
      video.removeEventListener('seeked', handleSeeked);
      video.removeEventListener('play', handlePlayAttempt);
      video.removeEventListener('error', handleError);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [computeTargetTime, flushSeek]);

  return {
    videoRef,
    isReady,
    hasError,
    duration,
    seekToProgress,
  };
}
