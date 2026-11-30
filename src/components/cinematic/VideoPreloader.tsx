import { useEffect } from 'react';
import type { CinematicSceneConfig } from '../../data/videos';

interface VideoPreloaderProps {
  scenes: CinematicSceneConfig[];
  activeSceneIndex: number;
  disabled?: boolean;
}

/**
 * Manages disciplined video preloading:
 * Keeps only the current scene and the immediate next scene primed,
 * avoiding simultaneous full-buffer loading across all scenes.
 */
export function VideoPreloader({
  scenes,
  activeSceneIndex,
  disabled = false,
}: VideoPreloaderProps) {
  useEffect(() => {
    if (disabled || typeof document === 'undefined') return;

    const nextScene = scenes[activeSceneIndex + 1];
    if (!nextScene) return;

    const existing = document.querySelector<HTMLLinkElement>(
      `link[data-chai-preload="${nextScene.id}"]`
    );
    if (existing) return;

    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'video';
    link.href = nextScene.videoSrc;
    link.setAttribute('data-chai-preload', nextScene.id);
    document.head.appendChild(link);

    return () => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    };
  }, [activeSceneIndex, disabled, scenes]);

  return null;
}
