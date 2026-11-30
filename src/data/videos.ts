export interface CinematicSceneConfig {
  id: string;
  index: number;
  chapterLabel: string;
  title: string;
  headline: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  frameDir: string;
  frameCount: number;
  frameExtension: 'webp' | 'jpg';
  /** Relative scroll duration weight (1 = equal share of total pinned scroll) */
  scrollWeight: number;
  /** Trim window in seconds for video fallback */
  startTime: number;
  endTime: number;
  /** Text alignment inside the pinned stage to preserve focal composition */
  textAlignment: 'left' | 'right' | 'bottom-left';
  accentGold?: boolean;
}

export interface CinematicSequenceConfig {
  totalScrollVhDesktop: number;
  totalScrollVhTablet: number;
  totalScrollVhMobile: number;
  /** Crossfade window as a fraction of scene progress */
  transitionOverlap: number;
  scenes: CinematicSceneConfig[];
}

/**
 * Central asset configuration for the CHAI continuous scroll-to-frame cinema.
 * Combines the four original Google Flow MP4 assets with extracted per-frame
 * sequences for Apple-style 60fps frame-accurate scrubbing starting from y = 0.
 */
export const CINEMATIC_CONFIG: CinematicSequenceConfig = {
  totalScrollVhDesktop: 1180,
  totalScrollVhTablet: 860,
  totalScrollVhMobile: 620,
  transitionOverlap: 0.16,
  scenes: [
    {
      id: 'the-first-sip',
      index: 0,
      chapterLabel: 'Scene 01 — The First Sip',
      title: 'The First Sip',
      headline: 'IT STARTS WITH A MOMENT.',
      subtitle: 'Some moments deserve to be savoured.',
      videoSrc: '/assets/aistudio/CHAI_VID_01_6fcf7951.mp4',
      posterSrc: '/images/posters/scene1_poster.jpg',
      frameDir: '/frames/scene1',
      frameCount: 158,
      frameExtension: 'webp',
      scrollWeight: 1.45,
      startTime: 0.1,
      endTime: 7.7,
      textAlignment: 'left',
    },
    {
      id: 'the-journey',
      index: 1,
      chapterLabel: 'Scene 02 — The Journey',
      title: 'The Journey',
      headline: 'FROM THE FINEST LEAVES.',
      subtitle: 'Every ingredient has a purpose. Every detail matters.',
      videoSrc: '/assets/aistudio/CHAI_VID_02_51c6bb9c.mp4',
      posterSrc: '/images/posters/scene2_poster.jpg',
      frameDir: '/frames/scene2',
      frameCount: 158,
      frameExtension: 'webp',
      scrollWeight: 1,
      startTime: 0.15,
      endTime: 7.75,
      textAlignment: 'bottom-left',
    },
    {
      id: 'the-art-of-brewing',
      index: 2,
      chapterLabel: 'Scene 03 — The Art of Brewing',
      title: 'The Art of Brewing',
      headline: 'CRAFTED WITH TRADITION.',
      subtitle: 'Rich flavours. Authentic ingredients. The perfect blend.',
      videoSrc: '/assets/aistudio/CHAI_VID_03_572e72d9.mp4',
      posterSrc: '/images/posters/scene3_poster.jpg',
      frameDir: '/frames/scene3',
      frameCount: 158,
      frameExtension: 'webp',
      scrollWeight: 1,
      startTime: 0.15,
      endTime: 7.75,
      textAlignment: 'left',
      accentGold: true,
    },
    {
      id: 'the-golden-pour',
      index: 3,
      chapterLabel: 'Scene 04 — The Golden Pour',
      title: 'The Golden Pour',
      headline: 'POURED TO SAVOUR.',
      subtitle: 'Velvety warmth, steeped whole and served the moment it reaches perfection.',
      videoSrc: '/assets/aistudio/CHAI_VID_04_6cab708d.mp4',
      posterSrc: '/images/posters/scene4_poster.jpg',
      frameDir: '/frames/scene4',
      frameCount: 158,
      frameExtension: 'webp',
      scrollWeight: 1,
      startTime: 0.15,
      endTime: 7.75,
      textAlignment: 'left',
    },
  ],
};

export const HERO_VIDEO_ASSET = {
  src: '/assets/aistudio/CHAI_VID_01_6fcf7951.mp4',
  poster: '/images/posters/scene1_poster.jpg',
};
