import React from 'react';

interface SceneTransitionProps {
  children: React.ReactNode;
  layerRef: React.RefObject<HTMLDivElement | null>;
  initialOpacity: number;
  zIndex: number;
}

/**
 * Overlapping composite layer wrapper that allows adjacent video scenes
 * to crossfade smoothly without exposing black frames between transitions.
 */
export function SceneTransition({
  children,
  layerRef,
  initialOpacity,
  zIndex,
}: SceneTransitionProps) {
  return (
    <div
      ref={layerRef}
      style={{
        opacity: initialOpacity,
        zIndex,
        willChange: 'opacity, transform',
      }}
      className="absolute inset-0 h-full w-full overflow-hidden bg-[#090807]"
    >
      {children}
    </div>
  );
}
