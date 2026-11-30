import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BONUS_CHAI_BOTANICALS,
  INGREDIENTS,
  TRADITIONAL_CHAI_INGREDIENTS,
  type FloatingIngredientKey,
} from '../../data/ingredients';
import { ensureGsapRegistered, prefersReducedMotion } from '../../lib/gsap';
import { InteractiveIngredientStage } from '../three/InteractiveIngredientStage';

export function IngredientsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedKey, setSelectedKey] = useState<FloatingIngredientKey>(
    TRADITIONAL_CHAI_INGREDIENTS[0].key
  );

  const allInspectable = useMemo(
    () => [...TRADITIONAL_CHAI_INGREDIENTS, ...BONUS_CHAI_BOTANICALS],
    []
  );

  const selectedIngredient = useMemo(
    () =>
      allInspectable.find((item) => item.key === selectedKey) ??
      TRADITIONAL_CHAI_INGREDIENTS[0],
    [allInspectable, selectedKey]
  );

  useEffect(() => {
    if (prefersReducedMotion() || !sectionRef.current) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-ingredient-card]');
      gsap.from(cards, {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      cards.forEach((card, idx) => {
        const parallaxLayer = card.querySelector<HTMLElement>('[data-ingredient-parallax]');
        if (!parallaxLayer) return;

        const travel = idx % 2 === 0 ? 5.5 : 7.5;
        gsap.fromTo(
          parallaxLayer,
          { yPercent: -travel },
          {
            yPercent: travel,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.75,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="the-ingredients"
      ref={sectionRef}
      className="relative border-t border-[#D6AE70]/15 bg-[#090807]/36 py-24 sm:py-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-8 border-b border-[#D6AE70]/15 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              The Ingredients
            </p>
            <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
              Traditional Masala Chai botanicals, sculpted in harvest balance.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-sans text-sm leading-relaxed text-[#F5EBDD]/75 sm:text-base">
              Every blend is composed strictly from whole spices and single-season Assam tea—never synthetic oils, dustings, or artificial aroma.
            </p>
            <a
              href="/ingredients"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/ingredients');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="mt-4 inline-block font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70] transition-colors hover:text-[#F5EBDD]"
            >
              Explore Botanical Sourcing →
            </a>
          </div>
        </div>

        {/* Interactive 3D Traditional Indian Masala Chai Matrix */}
        <div className="mt-14 grid grid-cols-1 items-start gap-10 border-b border-[#D6AE70]/15 pb-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="mb-6 flex items-end justify-between border-b border-[#D6AE70]/20 pb-4">
              <div>
                <p className="font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#D6AE70]">
                  Traditional Indian Masala Chai
                </p>
                <p className="mt-1 font-serif text-2xl font-medium text-[#F5EBDD]">
                  Nine essential elements &amp; purpose
                </p>
              </div>
              <span className="font-mono text-xs tabular-nums text-[#F5EBDD]/55">
                09 + 03
              </span>
            </div>

            <div className="border border-[#D6AE70]/20 bg-[#120D0A]/75">
              <div className="grid grid-cols-12 border-b border-[#D6AE70]/20 px-4 py-3 font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D6AE70]">
                <span className="col-span-1">#</span>
                <span className="col-span-6">Ingredient</span>
                <span className="col-span-5 text-right">Purpose</span>
              </div>

              <div className="divide-y divide-[#D6AE70]/12">
                {TRADITIONAL_CHAI_INGREDIENTS.map((item) => {
                  const isActive = item.key === selectedIngredient.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setSelectedKey(item.key)}
                      aria-pressed={isActive}
                      className={`grid w-full grid-cols-12 items-center px-4 py-3.5 text-left transition-colors ${
                        isActive
                          ? 'bg-[#D6AE70]/18 text-[#F5EBDD]'
                          : 'text-[#F5EBDD]/80 hover:bg-[#21140F]/70 hover:text-[#F5EBDD]'
                      }`}
                    >
                      <span
                        className={`col-span-1 font-mono text-xs tabular-nums ${
                          isActive ? 'text-[#D6AE70]' : 'text-[#F5EBDD]/45'
                        }`}
                      >
                        {item.number}
                      </span>
                      <span className="col-span-6 pr-3 font-sans text-sm font-medium">
                        {item.ingredient}
                      </span>
                      <span
                        className={`col-span-5 text-right font-sans text-xs tracking-wide ${
                          isActive ? 'text-[#D6AE70] font-medium' : 'text-[#F5EBDD]/65'
                        }`}
                      >
                        {item.purpose}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Regional Seasonal Aromatic Accents (Star Anise, Nutmeg, Fennel) */}
            <div className="mt-5">
              <p className="mb-2.5 font-sans text-[11px] font-medium tracking-[0.2em] uppercase text-[#D6AE70]/85">
                Regional Reserve Accents
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {BONUS_CHAI_BOTANICALS.map((bonus) => {
                  const isActive = bonus.key === selectedIngredient.key;
                  return (
                    <button
                      key={bonus.key}
                      type="button"
                      onClick={() => setSelectedKey(bonus.key)}
                      aria-pressed={isActive}
                      className={`border px-3.5 py-2.5 text-left transition-colors ${
                        isActive
                          ? 'border-[#D6AE70] bg-[#D6AE70]/18 text-[#F5EBDD]'
                          : 'border-[#D6AE70]/20 bg-[#120D0A]/65 text-[#F5EBDD]/80 hover:border-[#D6AE70]/50'
                      }`}
                    >
                      <p className="font-sans text-xs font-medium text-[#F5EBDD]">
                        {bonus.ingredient}
                      </p>
                      <p className="mt-0.5 font-sans text-[11px] text-[#D6AE70]">
                        {bonus.purpose}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <InteractiveIngredientStage ingredient={selectedIngredient} />
          </div>
        </div>

        {/* 5-Ingredient Editorial Harvest Grid */}
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {INGREDIENTS.map((item, idx) => (
            <article
              key={item.id}
              data-ingredient-card
              className={`group flex flex-col ${
                idx === 0 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#21140F]">
                <div
                  data-ingredient-parallax
                  className="relative -top-[9%] h-[118%] w-full will-change-transform"
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 border border-[#D6AE70]/15 transition-colors duration-300 group-hover:border-[#D6AE70]/45"
                />
              </div>

              <div className="mt-5 flex items-center gap-2 font-sans text-xs tracking-[0.14em] uppercase text-[#D6AE70]">
                <span className="font-mono tabular-nums">{item.number}</span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{item.origin}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5EBDD]">
                {item.name}
              </h3>

              <p className="mt-1 font-sans text-xs italic text-[#F5EBDD]/55">
                {item.botanicalName} — {item.role}
              </p>

              <p className="mt-3 font-sans text-sm leading-relaxed text-[#F5EBDD]/75">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
