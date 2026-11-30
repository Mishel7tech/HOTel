import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { RouterLink } from '../common/RouterLink';

const BREW_STEPS = [
  {
    step: '01',
    title: 'Awaken the Water',
    timing: '0:00 — 1:30',
    description:
      'Bring 120 ml of filtered spring water to a gentle rolling simmer in a heavy-bottomed saucepan. Add two heaped teaspoons of CHAI blend so the whole spices hydrate first.',
    image: '/images/products/copper_brew.jpg',
  },
  {
    step: '02',
    title: 'Bloom the Spices & Leaf',
    timing: '1:30 — 3:00',
    description:
      'Lower the flame as Assam leaves unfurl and release rich amber liquor alongside fragrant cardamom, ginger, and cinnamon.',
    image: '/images/posters/brewing_story.jpg',
  },
  {
    step: '03',
    title: 'Fold in Rich Milk',
    timing: '3:00 — 4:30',
    description:
      'Pour in 120 ml of whole milk (or creamy oat milk). Allow the mixture to rise twice to the rim of the vessel, lowering the heat between each crest.',
    image: '/images/products/floating_spices.jpg',
  },
  {
    step: '04',
    title: 'Aerate & Pour Warm',
    timing: '4:30 — 5:00',
    description:
      'Sweeten lightly with raw jaggery if desired, strain through a fine brass mesh from a height to create a delicate crema, and serve in warm fluted glass.',
    image: '/images/products/classic_masala.jpg',
  },
];

export function BrewingExperienceSection() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const current = BREW_STEPS[activeStepIdx];

  return (
    <section className="relative border-t border-[#D6AE70]/15 bg-[#090807]/38 py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-6 border-b border-[#D6AE70]/15 pb-10 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              The Brewing Experience
            </p>
            <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
              Five unhurried minutes at the stove.
            </h2>
          </div>

          <RouterLink
            href="/products/classic-masala-chai"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70] transition-colors hover:text-[#F5EBDD] shrink-0"
          >
            <span>Explore Classic Masala Chai</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          {/* Interactive Step List */}
          <div className="divide-y divide-[#D6AE70]/15 border-y border-[#D6AE70]/15 lg:col-span-6">
            {BREW_STEPS.map((item, idx) => {
              const isActive = idx === activeStepIdx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`flex w-full items-start gap-5 py-6 text-left transition-colors ${
                    isActive ? 'bg-[#21140F]/70 px-4' : 'px-2 hover:bg-[#21140F]/35'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums pt-1 ${
                      isActive ? 'text-[#D6AE70]' : 'text-[#F5EBDD]/45'
                    }`}
                  >
                    {item.step}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <h3
                        className={`font-serif text-2xl font-medium ${
                          isActive ? 'text-[#D6AE70]' : 'text-[#F5EBDD]'
                        }`}
                      >
                        {item.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-[#F5EBDD]/55 shrink-0">
                        {item.timing}
                      </span>
                    </div>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-[#F5EBDD]/75">
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Visual Preview Stage */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] w-full overflow-hidden border border-[#D6AE70]/20 bg-[#21140F]">
              <img
                src={current.image}
                alt={current.title}
                className="h-full w-full object-cover object-center transition-opacity duration-500"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/80 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-mono text-xs tabular-nums tracking-[0.18em] uppercase text-[#D6AE70]">
                  Step {current.step} · {current.timing}
                </p>
                <p className="mt-1 font-serif text-2xl text-[#F5EBDD]">
                  {current.title}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
