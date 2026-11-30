import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import type { CinematicSceneConfig } from '../../data/videos';

export interface CinematicOverlayHandle {
  updateOverlay: (opacity: number, translateY: number) => void;
}

interface CinematicOverlayProps {
  scene: CinematicSceneConfig;
  isInitiallyVisible: boolean;
}

export const CinematicOverlay = forwardRef<CinematicOverlayHandle, CinematicOverlayProps>(
  function CinematicOverlay({ scene, isInitiallyVisible }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useImperativeHandle(ref, () => ({
      updateOverlay: (opacity: number, translateY: number) => {
        if (!containerRef.current) return;
        containerRef.current.style.opacity = String(opacity);
        containerRef.current.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      },
    }));

    const alignmentClasses =
      scene.textAlignment === 'bottom-left'
        ? 'items-end pb-24 sm:pb-28 justify-start'
        : scene.textAlignment === 'right'
        ? 'items-center justify-end text-right'
        : 'items-center justify-start';

    return (
      <div
        ref={containerRef}
        style={{
          opacity: isInitiallyVisible ? 1 : 0,
          willChange: 'opacity, transform',
        }}
        className={`pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-7xl px-6 sm:px-10 lg:px-14 ${alignmentClasses}`}
      >
        <div className="max-w-xl">
          <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
            {scene.chapterLabel}
          </p>
          <h2
            className={`font-serif text-4xl leading-[1.04] font-medium tracking-tight sm:text-5xl lg:text-6xl ${
              scene.accentGold ? 'text-[#D6AE70]' : 'text-[#F5EBDD]'
            }`}
          >
            {scene.headline}
          </h2>
          <p className="mt-5 max-w-md font-sans text-base leading-relaxed text-[#F5EBDD]/85 sm:text-lg">
            {scene.subtitle}
          </p>
        </div>
      </div>
    );
  }
);
