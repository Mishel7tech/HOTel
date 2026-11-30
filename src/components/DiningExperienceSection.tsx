import { restaurantConfig } from '../config/restaurantConfig';
import { SectionHeading } from './SectionHeading';

const ATMOSPHERE_NOTES = [
  {
    index: '01',
    title: 'Evening Facade & Arrival',
    description:
      'Framed by illuminated stone steps, dark architectural window trim, and warm marquee lighting welcoming guests into the open glass lobby.',
    image: restaurantConfig.stills.v01Entrance,
    alt: 'Hotel Planet illuminated glass entrance and reception lobby',
  },
  {
    index: '02',
    title: 'Candlelit Stoneware Service',
    description:
      'Deep charcoal tableware and brass accents set against muted ambient candlelight allow the warm tones of saffron and curry to shine.',
    image: restaurantConfig.stills.v03Steam,
    alt: 'Warm candlelit presentation of Hotel Planet paneer curry in dark stoneware',
  },
  {
    index: '03',
    title: 'Table-Side Finishing Touch',
    description:
      'From crisp coriander garnishes to the slow ladle pour of saffron-pistachio rabri, dishes arrive piping hot with unhurried care.',
    image: restaurantConfig.stills.v04Pour,
    alt: 'Silver ladle pouring warm saffron rabri over silver-leaf gulab jamun',
  },
] as const;

export function DiningExperienceSection() {
  return (
    <section
      id="dining-experience"
      className="relative border-t border-[#C9A461]/15 bg-[#0D0B09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            indexLabel="05"
            eyebrow="Atmosphere & Service"
            title="A Sanctuary of Warm Amber Light"
            subtitle="Every frame documented here comes directly from Hotel Planet’s verified visual showcase—highlighting our illuminated evening arrival and candlelit vessel presentation."
          />
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {ATMOSPHERE_NOTES.map((note) => (
            <article
              key={note.index}
              className="group border border-[#C9A461]/20 bg-[#12100E] flex flex-col justify-between overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#090807]">
                <img
                  src={note.image}
                  alt={note.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#12100E] via-transparent to-transparent"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs tracking-[0.18em] text-[#C9A461] tabular-nums">
                    {note.index}. Atmosphere
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#F3ECE0]">
                    {note.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#A89E8E] leading-relaxed">
                    {note.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
