import React from 'react';
import { SAMPLE_TESTIMONIALS } from '../../data/testimonials';
import { RouterLink } from '../common/RouterLink';

export function TestimonialsSection() {
  return (
    <section className="relative border-t border-[#D6AE70]/15 bg-[#090807]/36 py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D6AE70]/15 pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-4 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              Tasting Room Notes
            </p>
            <h2 className="font-serif text-4xl leading-[1.06] font-medium text-[#F5EBDD] sm:text-5xl">
              Shared around the table.
            </h2>
          </div>
          <p className="font-sans text-xs tracking-[0.14em] uppercase text-[#F5EBDD]/50">
            Sample Tasting Impressions · Demo Content
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#D6AE70]/15 bg-[#21140F]/45 p-7"
            >
              <p className="font-serif text-xl leading-relaxed italic text-[#F5EBDD]/90">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-8 border-t border-[#D6AE70]/15 pt-4">
                <p className="font-sans text-sm font-medium text-[#F5EBDD]">
                  {item.author}
                </p>
                <RouterLink
                  href={`/products/${item.blend}`}
                  className="mt-1 inline-block font-sans text-xs text-[#D6AE70] hover:underline"
                >
                  {item.context}
                </RouterLink>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
