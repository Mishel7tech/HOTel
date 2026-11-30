import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'home', num: '01', label: 'Cinema Reel' },
  { id: 'story', num: '02', label: 'Story' },
  { id: 'experience', num: '03', label: 'Culinary Depth' },
  { id: 'menu', num: '04', label: 'Menu' },
  { id: 'dining-experience', num: '05', label: 'Atmosphere' },
  { id: 'gallery', num: '06', label: 'Gallery' },
  { id: 'reservation', num: '07', label: 'Reserve' },
  { id: 'contact', num: '08', label: 'Contact' },
] as const;

export function ScrollChapterNav() {
  const [activeId, setActiveId] = useState<string>('home');

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <aside
      aria-label="Chapter Navigation"
      className="fixed right-5 top-1/2 z-40 hidden xl:flex -translate-y-1/2 flex-col items-end gap-2.5"
    >
      {CHAPTERS.map((chapter) => {
        const isActive = chapter.id === activeId;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => jumpTo(chapter.id)}
            aria-label={`Jump to ${chapter.label}`}
            className="group flex items-center gap-3 py-0.5 text-right cursor-pointer"
          >
            <span
              className={`text-[11px] tracking-[0.14em] transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-[#DFBE7D]'
                  : 'opacity-0 translate-x-1 text-[#A89E8E] group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {chapter.num} · {chapter.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-px transition-all duration-200 ${
                isActive
                  ? 'w-7 bg-[#C9A461]'
                  : 'w-3 bg-white/30 group-hover:w-5 group-hover:bg-[#C9A461]/70'
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
