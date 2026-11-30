import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import type { CinematicSceneConfig } from '../../data/videos';
import { useScrollVideo } from '../../hooks/useScrollVideo';
import { SceneTransition } from './SceneTransition';

export interface ScrollVideoSceneHandle {
  updateFrame: (localProgress: number, layerOpacity: number, scale: number) => void;
}

interface ScrollVideoSceneProps {
  scene: CinematicSceneConfig;
  shouldLoad: boolean;
  isInitiallyVisible: boolean;
  zIndex: number;
  reducedMotion: boolean;
}

export const ScrollVideoScene = forwardRef<ScrollVideoSceneHandle, ScrollVideoSceneProps>(
  function ScrollVideoScene(
    { scene, shouldLoad, isInitiallyVisible, zIndex, reducedMotion },
    ref
  ) {
    const layerRef = useRef<HTMLDivElement | null>(null);
    const mediaScaleRef = useRef<HTMLDivElement | null>(null);

    const { videoRef, isReady, hasError, seekToProgress } = useScrollVideo({
      progress: 0,
      shouldLoad,
      startTime: scene.startTime,
      endTime: scene.endTime,
      disabled: reducedMotion,
    });

    useImperativeHandle(
      ref,
      () => ({
        updateFrame: (localProgress: number, layerOpacity: number, scale: number) => {
          if (layerRef.current) {
            layerRef.current.style.opacity = String(layerOpacity);
            layerRef.current.style.pointerEvents = layerOpacity > 0.15 ? 'auto' : 'none';
          }
          if (mediaScaleRef.current) {
            mediaScaleRef.current.style.transform = `scale(${scale.toFixed(4)})`;
          }
          seekToProgress(localProgress);
        },
      }),
      [seekToProgress]
    );

    return (
      <SceneTransition
        layerRef={layerRef}
        initialOpacity={isInitiallyVisible ? 1 : 0}
        zIndex={zIndex}
      >
        <div
          ref={mediaScaleRef}
          className="relative h-full w-full transition-none"
          style={{ willChange: 'transform' }}
        >
          {/* Poster backdrop ensures zero black frames prior to first decoded video frame */}
          <img
            src={scene.posterSrc}
            alt={scene.title}
            className="absolute inset-0 h-full w-full object-cover object-center select-none"
            draggable={false}
          />

          {!reducedMotion && !hasError && shouldLoad && (
            <video
              ref={videoRef}
              src={scene.videoSrc}
              poster={scene.posterSrc}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              controls={false}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-300 ${
                isReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {/* Left-only directional feather for editorial text contrast without top/bottom black bands */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/55 via-[#090807]/15 to-transparent"
          />
        </div>
      </SceneTransition>
    );
  }
);
