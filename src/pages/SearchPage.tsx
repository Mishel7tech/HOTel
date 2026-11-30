import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { RouterLink } from '../components/common/RouterLink';
import { ProductCard } from '../components/shop/ProductCard';
import { INGREDIENTS } from '../data/ingredients';
import { PRODUCTS } from '../data/products';
import { useRouter } from '../hooks/useRouter';

const SUGGESTIONS = ['Cardamom', 'Ginger', 'Assam', 'Masala', 'Cinnamon'];

export function SearchPage() {
  const { search, navigate } = useRouter();
  const initialQuery = useMemo(() => {
    const params = new URLSearchParams(search);
    return params.get('q') ?? '';
  }, [search]);

  const [query, setQuery] = useState(initialQuery);
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const normalized = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesCat =
        categoryFilter === 'all' || p.collectionSlugs.includes(categoryFilter as 'masala-chai' | 'premium-tea');
      if (!matchesCat) return false;
      if (!normalized) return true;
      return (
        p.title.toLowerCase().includes(normalized) ||
        p.subtitle.toLowerCase().includes(normalized) ||
        p.shortDescription.toLowerCase().includes(normalized) ||
        p.ingredientsSummary.some((ing) => ing.toLowerCase().includes(normalized)) ||
        p.tastingNotes.some((note) => note.toLowerCase().includes(normalized))
      );
    });
  }, [categoryFilter, normalized]);

  const matchingIngredients = useMemo(() => {
    if (!normalized) return [];
    return INGREDIENTS.filter(
      (i) =>
        i.name.toLowerCase().includes(normalized) ||
        i.origin.toLowerCase().includes(normalized) ||
        i.description.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = encodeURIComponent(query.trim());
    navigate(encoded ? `/search?q=${encoded}` : '/search');
  };

  return (
    <div className="min-h-screen bg-[#090807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <p className="mb-3 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
          Catalog Search
        </p>
        <h1 className="font-serif text-4xl font-medium text-[#F5EBDD] sm:text-5xl">
          Search blends &amp; botanicals.
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#D6AE70]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Masala Chai, Assam, Cardamom, Ginger..."
              aria-label="Search blends and botanicals"
              className="min-h-[48px] w-full border border-[#D6AE70]/30 bg-[#21140F]/60 pr-4 pl-11 font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/45 focus:border-[#D6AE70] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="min-h-[48px] bg-[#D6AE70] px-8 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
          >
            Search
          </button>
        </form>

        {/* Suggestions & Collection Filter */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#D6AE70]/15 pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-sans text-xs text-[#F5EBDD]/55">Suggestions:</span>
            {SUGGESTIONS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  navigate(`/search?q=${encodeURIComponent(term)}`);
                }}
                className="border border-[#D6AE70]/25 px-3 py-1 font-sans text-xs text-[#D6AE70] transition-colors hover:border-[#D6AE70] hover:bg-[#D6AE70]/10"
              >
                {term}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'masala-chai', label: 'Masala Chai' },
              { id: 'premium-tea', label: 'Premium Tea' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`min-h-[36px] border px-3 py-1.5 font-sans text-xs transition-colors ${
                  categoryFilter === tab.id
                    ? 'border-[#D6AE70] bg-[#D6AE70] text-[#090807]'
                    : 'border-[#D6AE70]/20 text-[#F5EBDD]/75 hover:border-[#D6AE70]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="mt-10">
          <p className="mb-6 font-sans text-xs tracking-[0.18em] uppercase text-[#F5EBDD]/60">
            {matchingProducts.length} product{matchingProducts.length === 1 ? '' : 's'} found
            {normalized ? ` for "${query}"` : ''}
          </p>

          {matchingProducts.length === 0 ? (
            <div className="border border-[#D6AE70]/20 bg-[#21140F]/40 p-12 text-center">
              <p className="font-serif text-3xl text-[#F5EBDD]">
                No blends matched &ldquo;{query}&rdquo;.
              </p>
              <p className="mt-2 font-sans text-sm text-[#F5EBDD]/70">
                Try searching for Cardamom, Ginger, Assam, or browse the complete collection.
              </p>
              <RouterLink
                href="/collections"
                className="mt-6 inline-flex min-h-[44px] items-center border border-[#D6AE70] px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6AE70] hover:bg-[#D6AE70] hover:text-[#090807]"
              >
                View All Blends
              </RouterLink>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {matchingProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {matchingIngredients.length > 0 && (
            <div className="mt-16 border-t border-[#D6AE70]/15 pt-10">
              <p className="mb-6 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#D6AE70]">
                Matching Botanicals ({matchingIngredients.length})
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {matchingIngredients.map((ing) => (
                  <RouterLink
                    key={ing.id}
                    href="/ingredients"
                    className="flex items-center gap-4 border border-[#D6AE70]/20 bg-[#21140F]/45 p-4 transition-colors hover:border-[#D6AE70]"
                  >
                    <img
                      src={ing.image}
                      alt={ing.name}
                      className="h-16 w-16 object-cover bg-[#090807]"
                    />
                    <div>
                      <p className="font-serif text-xl text-[#F5EBDD]">{ing.name}</p>
                      <p className="text-xs text-[#D6AE70]">{ing.origin}</p>
                    </div>
                  </RouterLink>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
