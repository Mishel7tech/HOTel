import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { INGREDIENTS } from '../../data/ingredients';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../hooks/useCart';
import { useRouter } from '../../hooks/useRouter';

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useCart();
  const { navigate } = useRouter();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeSearch, isSearchOpen]);

  const normalized = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!normalized) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.subtitle.toLowerCase().includes(normalized) ||
        p.shortDescription.toLowerCase().includes(normalized) ||
        p.tastingNotes.some((n) => n.toLowerCase().includes(normalized))
    );
  }, [normalized]);

  const matchingIngredients = useMemo(() => {
    if (!normalized) return INGREDIENTS;
    return INGREDIENTS.filter(
      (i) =>
        i.name.toLowerCase().includes(normalized) ||
        i.origin.toLowerCase().includes(normalized) ||
        i.description.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  if (!isSearchOpen) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    const encoded = encodeURIComponent(query.trim());
    navigate(encoded ? `/search?q=${encoded}` : '/search');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search CHAI catalog"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#090807]/90 px-4 pt-20 pb-10 sm:pt-24"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-2xl border border-[#D6AE70]/25 bg-[#21140F] p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <form
          onSubmit={handleSearchSubmit}
          className="flex items-center justify-between border-b border-[#D6AE70]/20 pb-4"
        >
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-4 w-4 text-[#D6AE70]" aria-hidden="true" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search blends, cardamom, Assam, ginger..."
              className="w-full bg-transparent font-sans text-sm text-[#F5EBDD] placeholder:text-[#F5EBDD]/45 focus:outline-none sm:text-base"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="hidden border border-[#D6AE70]/35 px-3 py-1.5 font-sans text-[11px] tracking-[0.14em] uppercase text-[#D6AE70] transition-colors hover:bg-[#D6AE70] hover:text-[#090807] sm:inline-block"
            >
              View All
            </button>
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD]/70 transition-colors hover:text-[#D6AE70]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </form>

        <div className="mt-6 max-h-[60vh] space-y-8 overflow-y-auto pr-1">
          <div>
            <p className="mb-3 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#D6AE70]">
              Tea Blends ({matchingProducts.length})
            </p>
            {matchingProducts.length === 0 ? (
              <p className="text-sm text-[#F5EBDD]/60">No blends matched your search.</p>
            ) : (
              <div className="divide-y divide-[#D6AE70]/10">
                {matchingProducts.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      closeSearch();
                      navigate(`/products/${product.handle}`);
                    }}
                    className="flex w-full items-center justify-between gap-4 py-3 text-left transition-colors hover:bg-[#382116]/45"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.images[0]?.src}
                        alt={product.title}
                        className="h-14 w-14 object-cover bg-[#090807]"
                      />
                      <div>
                        <p className="font-serif text-lg font-medium text-[#F5EBDD]">
                          {product.title}
                        </p>
                        <p className="font-sans text-xs text-[#F5EBDD]/65">
                          {product.category} · From ${product.variants[0]?.price}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#D6AE70]" aria-hidden="true" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div>
            <p className="mb-3 font-sans text-xs font-medium tracking-[0.2em] uppercase text-[#D6AE70]">
              Botanicals &amp; Spices ({matchingIngredients.length})
            </p>
            {matchingIngredients.length === 0 ? (
              <p className="text-sm text-[#F5EBDD]/60">No ingredients matched your search.</p>
            ) : (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {matchingIngredients.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      closeSearch();
                      navigate('/ingredients');
                    }}
                    className="flex items-center gap-3 border border-[#D6AE70]/15 bg-[#090807]/40 p-2.5 text-left transition-colors hover:border-[#D6AE70]/50"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-11 w-11 object-cover bg-[#090807]"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-serif text-base text-[#F5EBDD]">
                        {item.name}
                      </p>
                      <p className="truncate text-xs text-[#F5EBDD]/60">{item.origin}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
