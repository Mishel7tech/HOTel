import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { RouterLink } from '../components/common/RouterLink';
import { ProductCard } from '../components/shop/ProductCard';
import { COLLECTIONS, getCollectionBySlug } from '../data/collections';
import { PRODUCTS } from '../data/products';

interface CollectionsPageProps {
  collectionSlug?: string;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'title-asc';
type PriceFilter = 'all' | 'under-30' | '30-plus';

export function CollectionsPage({ collectionSlug = 'all' }: CollectionsPageProps) {
  const activeCollection = getCollectionBySlug(collectionSlug) ?? COLLECTIONS[0];
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS.filter((p) =>
      activeCollection.productHandles.includes(p.handle)
    );

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.tastingNotes.some((n) => n.toLowerCase().includes(q))
      );
    }

    if (priceFilter === 'under-30') {
      list = list.filter((p) => (p.variants[0]?.price ?? 0) < 30);
    } else if (priceFilter === '30-plus') {
      list = list.filter((p) => (p.variants[0]?.price ?? 0) >= 30);
    }

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (a.variants[0]?.price ?? 0) - (b.variants[0]?.price ?? 0));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (b.variants[0]?.price ?? 0) - (a.variants[0]?.price ?? 0));
    } else if (sortBy === 'title-asc') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      sorted.sort((a, b) => a.bestsellerRank - b.bestsellerRank);
    }

    return sorted;
  }, [activeCollection, priceFilter, searchTerm, sortBy]);

  const resetFilters = () => {
    setSearchTerm('');
    setPriceFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen bg-[#090807] pt-24 pb-24 sm:pt-28">
      {/* Editorial Collection Header */}
      <div className="border-b border-[#D6AE70]/15 bg-[#21140F]/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-12 lg:px-14">
          <div className="lg:col-span-7">
            <p className="mb-3 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              {activeCollection.subtitle}
            </p>
            <h1 className="font-serif text-4xl leading-[1.05] font-medium text-[#F5EBDD] sm:text-5xl lg:text-6xl">
              {activeCollection.title}
            </h1>
            <p className="mt-5 max-w-xl font-sans text-sm leading-relaxed text-[#F5EBDD]/80 sm:text-base">
              {activeCollection.description}
            </p>

            {/* Collection Route Tabs */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {COLLECTIONS.map((col) => {
                const href =
                  col.slug === 'all' ? '/collections' : `/collections/${col.slug}`;
                const isActive = col.slug === activeCollection.slug;
                return (
                  <RouterLink
                    key={col.id}
                    href={href}
                    className={`min-h-[40px] border px-4 py-2 font-sans text-xs font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap ${
                      isActive
                        ? 'border-[#D6AE70] bg-[#D6AE70] text-[#090807]'
                        : 'border-[#D6AE70]/25 text-[#F5EBDD]/80 hover:border-[#D6AE70] hover:text-[#F5EBDD]'
                    }`}
                  >
                    {col.slug === 'all' ? 'All Blends' : col.title.replace(' Collection', '')}
                  </RouterLink>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D6AE70]/20 bg-[#090807]">
              <img
                src={activeCollection.heroImage}
                alt={activeCollection.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="mx-auto max-w-7xl px-6 pt-10 sm:px-10 lg:px-14">
        <div className="flex flex-col gap-4 border-b border-[#D6AE70]/15 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#D6AE70]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Filter blends or spice notes..."
              aria-label="Filter collection products"
              className="min-h-[44px] w-full border border-[#D6AE70]/25 bg-[#21140F]/60 pr-4 pl-10 font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/45 focus:border-[#D6AE70] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-xs text-[#F5EBDD]/60">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#D6AE70]" aria-hidden="true" />
              <span className="uppercase tracking-[0.14em]">Price:</span>
            </div>

            {(['all', 'under-30', '30-plus'] as PriceFilter[]).map((pf) => (
              <button
                key={pf}
                type="button"
                onClick={() => setPriceFilter(pf)}
                className={`min-h-[38px] border px-3 py-1.5 font-sans text-xs transition-colors ${
                  priceFilter === pf
                    ? 'border-[#D6AE70] bg-[#D6AE70]/15 text-[#D6AE70]'
                    : 'border-[#D6AE70]/20 text-[#F5EBDD]/70 hover:border-[#D6AE70]/50'
                }`}
              >
                {pf === 'all' ? 'All' : pf === 'under-30' ? 'Under $30' : '$30 & Above'}
              </button>
            ))}

            <label htmlFor="collection-sort" className="sr-only">
              Sort blends
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[38px] border border-[#D6AE70]/25 bg-[#21140F] px-3 py-1.5 font-sans text-xs text-[#F5EBDD] focus:border-[#D6AE70] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="title-asc">Alphabetical: A–Z</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="my-16 border border-[#D6AE70]/20 bg-[#21140F]/40 p-12 text-center">
            <p className="font-serif text-3xl text-[#F5EBDD]">
              No blends match those filters.
            </p>
            <p className="mt-2 font-sans text-sm text-[#F5EBDD]/70">
              Try clearing your search term or resetting the price filter.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 border border-[#D6AE70] px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6AE70] transition-colors hover:bg-[#D6AE70] hover:text-[#090807]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
