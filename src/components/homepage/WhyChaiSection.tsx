import React from 'react';

const PILLARS = [
  {
    number: '01',
    title: 'Single-Estate Second Flush',
    detail: 'Upper Assam harvests selected during peak June sweetness',
    copy: 'We source unblended Assam lots exclusively during second flush so the liquor pours bright copper with velvety tannin structure—never dusty fannings.',
  },
  {
    number: '02',
    title: '48-Hour Crack-to-Seal',
    detail: 'Volatile spice oils preserved at peak aroma',
    copy: 'Whole green cardamom, true cinnamon quills, and heirloom ginger are cracked in micro-batches within forty-eight hours of nitrogen-flushed tinning.',
  },
  {
    number: '03',
    title: 'Zero Extracts or Syrups',
    detail: 'Pure botanical leaf and root in every spoonful',
    copy: 'No flavour sprays, concentrates, or artificial sweeteners. What blooms in your copper saucepan is strictly real leaf and whole Indian spice.',
  },
];

export function WhyChaiSection() {
  return (
    <section className="relative border-t border-[#D6AE70]/15 bg-[#21140F]/42 py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="max-w-2xl">
          <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
            Why CHAI
          </p>
          <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
            Uncompromising craft from harvest to copper pot.
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#D6AE70]/20 pt-12 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.number} className="flex flex-col">
              <div className="flex items-center gap-3 font-sans text-xs tracking-[0.18em] uppercase text-[#D6AE70]">
                <span className="font-mono tabular-nums">{pillar.number}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F5EBDD]/60">{pillar.detail}</span>
              </div>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#F5EBDD]">
                {pillar.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-[#F5EBDD]/75">
                {pillar.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
