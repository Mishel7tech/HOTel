import { useMemo, useState } from 'react';
import { Info, Search } from 'lucide-react';
import { restaurantConfig } from '../config/restaurantConfig';
import { SectionHeading } from './SectionHeading';

type DietaryFilter = 'All' | 'Signature' | 'Jain Option';

export function MenuSection() {
  const categories = restaurantConfig.menu.categories;
  const [activeCategoryId, setActiveCategoryId] = useState<string>(categories[0].id);
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCategoryId) ?? categories[0],
    [categories, activeCategoryId]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeCategory.items.filter((item) => {
      const matchesDietary =
        dietaryFilter === 'All' || item.dietaryNote === dietaryFilter;
      const matchesQuery =
        q === '' ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesDietary && matchesQuery;
    });
  }, [activeCategory, dietaryFilter, searchQuery]);

  return (
    <section
      id="menu"
      className="relative scroll-mt-20 border-t border-[#C9A461]/15 bg-[#0D0B09] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <SectionHeading
            indexLabel="04"
            eyebrow="Vegetarian Food Experience"
            title="Curated Courses Across Eight Kitchens"
            subtitle="Explore Hotel Planet’s pure vegetarian repertoire, configurable across starters, paneer specialties, slow-cooked curries, clay tandoor, biryani, artisan breads, desserts, and infusions."
          />

          {/* Search & Dietary Filter Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <label className="relative flex items-center">
              <span className="sr-only">Search dishes</span>
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#A89E8E]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter dishes..."
                className="min-h-[42px] w-full sm:w-52 border border-[#C9A461]/25 bg-[#12100E] pl-10 pr-3.5 text-xs text-[#F3ECE0] placeholder:text-[#A89E8E]/70 focus:border-[#C9A461] focus:outline-none"
              />
            </label>

            <div className="flex items-center border border-[#C9A461]/25 bg-[#12100E] p-1">
              {(['All', 'Signature', 'Jain Option'] as const).map((filter) => {
                const active = dietaryFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setDietaryFilter(filter)}
                    className={`min-h-[34px] px-3 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C9A461] text-[#090807]'
                        : 'text-[#A89E8E] hover:text-[#F3ECE0]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Explicit Demo Data Disclosure */}
        {restaurantConfig.menu.isDemoData && (
          <div
            role="note"
            className="mt-8 flex items-start gap-3 border border-[#C9A461]/30 bg-[#15120E] px-5 py-3.5 text-xs text-[#DFBE7D]"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A461]" />
            <p className="leading-relaxed">
              <span className="font-semibold">Demo Menu Data:</span>{' '}
              <span className="text-[#F3ECE0]/85">{restaurantConfig.menu.demoNotice}</span>
            </p>
          </div>
        )}

        {/* 8 Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-10 flex flex-wrap gap-2 border-b border-white/10 pb-5"
        >
          {categories.map((cat) => {
            const isActive = cat.id === activeCategory.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`min-h-[42px] border px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#C9A461] bg-[#C9A461] text-[#090807]'
                    : 'border-white/10 bg-[#12100E] text-[#F3ECE0]/80 hover:border-[#C9A461]/50 hover:text-[#DFBE7D]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Header & Items */}
        <div className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-6 border-b border-white/10">
            <h3 className="font-serif text-3xl font-medium text-[#F3ECE0]">
              {activeCategory.label}
            </h3>
            <p className="text-xs sm:text-sm text-[#A89E8E] max-w-xl">
              {activeCategory.editorialIntro}
            </p>
          </div>

          {filteredItems.length === 0 ? (
            <div className="py-16 text-center border-b border-white/10">
              <p className="font-serif text-2xl text-[#F3ECE0]">
                No dishes match the current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDietaryFilter('All');
                  setSearchQuery('');
                }}
                className="mt-4 border border-[#C9A461]/50 px-4 py-2 text-xs text-[#DFBE7D] hover:bg-[#C9A461] hover:text-[#090807] transition-colors cursor-pointer"
              >
                Reset Menu Filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="py-6 sm:py-7 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-start"
                >
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h4 className="font-serif text-2xl font-medium text-[#F3ECE0]">
                        {item.name}
                      </h4>
                      {item.hindiSubtitle && (
                        <span className="text-xs text-[#C9A461]/80">
                          {item.hindiSubtitle}
                        </span>
                      )}
                    </div>

                    <p className="mt-2 max-w-2xl text-sm text-[#A89E8E] leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#A89E8E]">
                      <span className="text-[#C9A461]">{item.dietaryNote}</span>
                      <span aria-hidden="true">·</span>
                      <span>Spice: {item.spiceLevel}</span>
                    </div>
                  </div>

                  <div className="md:text-right shrink-0">
                    <div className="font-serif text-2xl font-medium text-[#DFBE7D] tabular-nums">
                      {restaurantConfig.menu.currencySymbol}
                      {item.samplePriceInr}
                    </div>
                    {restaurantConfig.menu.isDemoData && (
                      <span className="block text-[11px] text-[#A89E8E]">
                        Sample price (demo)
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
