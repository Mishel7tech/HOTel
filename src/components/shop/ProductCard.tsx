import React, { useState } from 'react';
import { ArrowUpRight, Eye, Plus } from 'lucide-react';
import type { Product } from '../../data/products';
import { useCart } from '../../hooks/useCart';
import { RouterLink } from '../common/RouterLink';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, openQuickView } = useCart();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const selectedVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const primaryImage = product.images[0];

  return (
    <article
      data-product-card
      className="group flex flex-col border border-[#D6AE70]/15 bg-[#21140F]/55 transition-colors duration-300 hover:border-[#D6AE70]/45"
    >
      {/* Large Editorial Product Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#090807]">
        <RouterLink
          href={`/products/${product.handle}`}
          aria-label={`View ${product.title}`}
          className="block h-full w-full"
        >
          <img
            src={primaryImage?.src}
            alt={primaryImage?.alt ?? product.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/60 via-transparent to-transparent"
          />
        </RouterLink>

        <div className="absolute right-3 bottom-3 flex items-center gap-2 opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => openQuickView(product)}
            aria-label={`Quick view ${product.title}`}
            className="inline-flex h-9 items-center gap-1.5 border border-[#D6AE70]/45 bg-[#090807]/80 px-3 text-[11px] font-medium tracking-[0.12em] uppercase text-[#D6AE70] backdrop-blur-sm transition-colors hover:bg-[#D6AE70] hover:text-[#090807]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Quick View</span>
          </button>
          <RouterLink
            href={`/products/${product.handle}`}
            aria-label={`Open ${product.title} page`}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#D6AE70]/45 bg-[#090807]/80 text-[#D6AE70] backdrop-blur-sm transition-colors hover:bg-[#D6AE70] hover:text-[#090807]"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>

      {/* Product Copy & Interactive Controls */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 font-sans text-xs tracking-[0.14em] uppercase text-[#D6AE70]">
            <span className="truncate">{product.category}</span>
            <span className="font-mono text-sm font-medium tabular-nums text-[#F5EBDD] shrink-0">
              ${selectedVariant.price}
            </span>
          </div>

          <RouterLink href={`/products/${product.handle}`} className="mt-2 block text-left">
            <h3 className="font-serif text-2xl font-medium text-[#F5EBDD] transition-colors group-hover:text-[#D6AE70]">
              {product.title}
            </h3>
          </RouterLink>

          <p className="mt-2 line-clamp-3 font-sans text-sm leading-relaxed text-[#F5EBDD]/75">
            {product.shortDescription}
          </p>
        </div>

        <div className="mt-6 border-t border-[#D6AE70]/15 pt-5">
          {/* Size Selection */}
          <div className="mb-4">
            <p className="mb-2 font-sans text-[11px] tracking-[0.16em] uppercase text-[#F5EBDD]/60">
              Size — {selectedVariant.servings}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {product.variants.map((variant, idx) => {
                const isSelected = idx === selectedVariantIdx;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`min-h-[38px] border px-2 py-1.5 font-mono text-xs tabular-nums transition-colors ${
                      isSelected
                        ? 'border-[#D6AE70] bg-[#D6AE70] font-medium text-[#090807]'
                        : 'border-[#D6AE70]/20 bg-[#090807]/50 text-[#F5EBDD]/80 hover:border-[#D6AE70]/60'
                    }`}
                  >
                    {variant.weightGrams}g
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => addToCart(product, selectedVariant, 1)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#D6AE70] px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#090807] transition-colors duration-200 hover:bg-[#F5EBDD] whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add to Cart</span>
            </button>

            <RouterLink
              href={`/products/${product.handle}`}
              className="inline-flex min-h-[44px] items-center justify-center border border-[#D6AE70]/30 px-4 py-2.5 font-sans text-xs font-medium tracking-[0.14em] uppercase text-[#F5EBDD] transition-colors duration-200 hover:border-[#D6AE70] hover:text-[#D6AE70] whitespace-nowrap shrink-0"
            >
              Details
            </RouterLink>
          </div>
        </div>
      </div>
    </article>
  );
}
