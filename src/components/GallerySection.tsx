import { TouchEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import { GalleryMediaItem, restaurantConfig } from '../config/restaurantConfig';
import { SectionHeading } from './SectionHeading';

type GalleryCategoryFilter = 'All' | GalleryMediaItem['category'];

const FILTER_OPTIONS: GalleryCategoryFilter[] = [
  'All',
  'Architecture',
  'Kitchen Craft',
  'Cuisine',
  'Desserts',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryCategoryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const visibleItems = useMemo(() => {
    if (filter === 'All') return restaurantConfig.gallery;
    return restaurantConfig.gallery.filter((item) => item.category === filter);
  }, [filter]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + visibleItems.length) % visibleItems.length;
    });
  }, [visibleItems.length]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % visibleItems.length;
    });
  }, [visibleItems.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, goPrev, goNext]);

  const handleTouchStart = (e: TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const diff = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(diff) > 48) {
      if (diff > 0) goPrev();
      else goNext();
    }
  };

  return (
    <section
      id="gallery"
      className="relative scroll-mt-20 border-t border-[#C9A461]/15 bg-[#090807] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            indexLabel="06"
            eyebrow="Visual Archive"
            title="Cinematic Frames & Motion Studies"
            subtitle="Inspect full-screen video reels and photographic frames captured from Hotel Planet’s architectural reveal, copper-kadhai kitchen, paneer presentation, and rabri finale."
          />

          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5 border border-[#C9A461]/25 bg-[#12100E] p-1">
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setFilter(option);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[36px] px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#C9A461] text-[#090807]'
                      : 'text-[#A89E8E] hover:text-[#F3ECE0]'
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleItems.map((item, idx) => {
            const isWide = item.featured && filter === 'All';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group relative overflow-hidden border border-[#C9A461]/20 bg-[#12100E] text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#C9A461] ${
                  isWide ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[16/10]'
                }`}
              >
                <img
                  src={item.type === 'video' ? item.poster : item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#090807]/90 via-[#090807]/20 to-transparent"
                />

                <div className="absolute top-4 right-4 flex items-center gap-2 border border-white/20 bg-[#090807]/75 px-3 py-1.5 text-[11px] text-[#F3ECE0] transition-colors group-hover:border-[#C9A461]">
                  {item.type === 'video' ? (
                    <>
                      <Play className="h-3 w-3 text-[#C9A461]" />
                      <span>Video · {item.durationLabel}</span>
                    </>
                  ) : (
                    <>
                      <Maximize2 className="h-3 w-3 text-[#C9A461]" />
                      <span>View Still</span>
                    </>
                  )}
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-xs text-[#C9A461]">
                    {item.category}
                  </div>
                  <h3 className="mt-1 font-serif text-xl sm:text-2xl font-medium text-[#F3ECE0]">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal (Keyboard + Touch Swipe) */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#090807]/96 backdrop-blur-md p-4 sm:p-8"
        >
          {/* Top Lightbox Header */}
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
            <div className="text-xs text-[#A89E8E] tabular-nums">
              <span className="text-[#C9A461]">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(visibleItems.length).padStart(2, '0')}
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{activeItem.category}</span>
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close gallery lightbox"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#12100E] text-[#F3ECE0] hover:border-[#C9A461] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Main Lightbox Media Stage */}
          <div className="relative my-auto flex items-center justify-center py-4">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous gallery item"
              className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 bg-[#12100E]/90 text-[#F3ECE0] hover:border-[#C9A461] transition-colors mr-4 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="relative max-h-[68vh] w-full max-w-5xl overflow-hidden border border-[#C9A461]/25 bg-black aspect-video">
              {activeItem.type === 'video' ? (
                <video
                  key={activeItem.id}
                  src={activeItem.src}
                  poster={activeItem.poster}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <img
                  key={activeItem.id}
                  src={activeItem.src}
                  alt={activeItem.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              )}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next gallery item"
              className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center border border-white/20 bg-[#12100E]/90 text-[#F3ECE0] hover:border-[#C9A461] transition-colors ml-4 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Caption + Mobile Prev/Next */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-4">
            <div>
              <h3 className="font-serif text-2xl font-medium text-[#F3ECE0]">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#A89E8E]">
                {activeItem.caption}
              </p>
            </div>

            <div className="flex sm:hidden items-center gap-2 self-end">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous item"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#12100E] text-[#F3ECE0]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next item"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 bg-[#12100E] text-[#F3ECE0]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
