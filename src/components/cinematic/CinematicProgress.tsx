import React, { useEffect, useMemo, useState } from 'react';
import type { CinematicSceneConfig } from '../../data/videos';
import { prefersReducedMotion } from '../../lib/gsap';

interface CinematicProgressProps {
  scenes: CinematicSceneConfig[];
  activeSceneIndex: number;
  isHeroPhase: boolean;
  progressFillRef: React.RefObject<HTMLDivElement | null>;
  barContainerRef: React.RefObject<HTMLDivElement | null>;
  onSelectChapter: (progressTarget: number) => void;
}

const CHAI_TAGLINES: readonly string[][] = [
  // 00 · Prelude
  [
    'Brewed slow. Savoured deep.',
    'Not just tea. A quiet ritual.',
    'Single-estate Assam, whole spices.',
  ],
  // 01 · The First Sip
  [
    'Warmth in every golden pour.',
    'Crafted for unhurried mornings.',
    'Velvet milk, Assam & whole masala.',
  ],
  // 02 · The Journey
  [
    'Every leaf chosen at peak harvest.',
    'Rooted in Indian spice craft.',
    'Whole cardamom, ginger & cinnamon.',
  ],
  // 03 · The Art of Brewing
  [
    'Tradition steeped to perfection.',
    'Simmered over flame, never rushed.',
    'The warmth of authentic Indian chai.',
  ],
  // 04 · The Golden Pour
  [
    'Poured warm. Shared slowly.',
    'From brass kettle to fluted glass.',
    'Velvet crema, amber & spice.',
  ],
];

/**
 * Minimalist fixed-position bottom cinematic chapter bar displaying
 * CHAI editorial taglines in place of technical progress counters.
 */
export function CinematicProgress({
  scenes,
  activeSceneIndex,
  isHeroPhase,
  progressFillRef,
  barContainerRef,
  onSelectChapter,
}: CinematicProgressProps) {
  const chapterSlot = isHeroPhase ? 0 : Math.min(CHAI_TAGLINES.length - 1, activeSceneIndex + 1);
  const pool = CHAI_TAGLINES[chapterSlot];
  const [taglineIndex, setTaglineIndex] = useState(0);

  const chapterTargets = useMemo(() => {
    const totalWeight = scenes.reduce((sum, s) => sum + s.scrollWeight, 0);
    let cursor = 0;
    return scenes.map((s, idx) => {
      const span = s.scrollWeight / totalWeight;
      const start = cursor;
      const end = cursor + span;
      cursor = end;
      if (idx === 0) {
        return 0.22;
      }
      return Number(((start + end) * 0.5).toFixed(3));
    });
  }, [scenes]);

  useEffect(() => {
    setTaglineIndex(0);
  }, [chapterSlot]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % pool.length);
    }, 4200);
    return () => window.clearInterval(id);
  }, [pool.length]);

  const currentTagline = pool[taglineIndex % pool.length];

  return (
    <div
      ref={barContainerRef}
      aria-label="Cinematic sequence chapters"
      className="fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-[#090807]/80 via-[#090807]/35 to-transparent pt-2 transition-all duration-300"
    >
      {/* Full-bleed viewport-width hairline progress accent */}
      <div className="relative h-[1.5px] w-full overflow-hidden bg-[#F5EBDD]/15">
        <div
          ref={progressFillRef}
          style={{ transform: 'scaleX(0)', transformOrigin: 'left center' }}
          className="h-full w-full bg-gradient-to-r from-[#B87935] via-[#D6AE70] to-[#F5EBDD]"
        />
      </div>

      {/* Minimalist compact chapter navigation & rotating CHAI taglines */}
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between gap-4 px-5 sm:h-10 sm:px-10 lg:px-14 [text-shadow:0_1px_10px_rgba(9,8,7,0.85)]">
        <div className="flex items-center gap-4 overflow-x-auto sm:gap-6">
          <button
            type="button"
            onClick={() => onSelectChapter(0)}
            className={`text-[11px] font-medium tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0 ${
              isHeroPhase ? 'text-[#D6AE70]' : 'text-[#F5EBDD]/50 hover:text-[#F5EBDD]'
            }`}
          >
            00 · Prelude
          </button>

          {scenes.map((scene, idx) => {
            const isActive = !isHeroPhase && idx === activeSceneIndex;
            const target = chapterTargets[idx] ?? 0.5;
            return (
              <button
                key={scene.id}
                type="button"
                onClick={() => onSelectChapter(target)}
                className={`text-[11px] font-medium tracking-[0.15em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-[#D6AE70]' : 'text-[#F5EBDD]/50 hover:text-[#F5EBDD]'
                }`}
              >
                0{idx + 1} · {scene.title}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-2.5 shrink-0 lg:flex">
          <span
            aria-hidden="true"
            className="h-1 w-1 rounded-full bg-[#D6AE70]/75"
          />
          <p
            key={`${chapterSlot}-${taglineIndex}`}
            className="font-serif text-sm italic tracking-wide text-[#D6AE70] transition-opacity duration-500 whitespace-nowrap"
          >
            {currentTagline}
          </p>
        </div>
      </div>
    </div>
  );
}
