import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { RouterLink } from '../components/common/RouterLink';
import { getProductByHandle, PRODUCTS } from '../data/products';
import { useCart } from '../hooks/useCart';

interface ProductDetailPageProps {
  handle: string;
}

export function ProductDetailPage({ handle }: ProductDetailPageProps) {
  const product = getProductByHandle(handle);
  const { addToCart } = useCart();

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedImageIdx(0);
    setSelectedVariantIdx(0);
    setQuantity(1);
    setJustAdded(false);
  }, [handle]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#090807] px-6 pt-32 pb-24 text-center">
        <p className="font-sans text-xs tracking-[0.22em] uppercase text-[#D6AE70]">
          Product Not Found
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#F5EBDD]">
          This blend is currently unavailable.
        </h1>
        <RouterLink
          href="/collections"
          className="mt-8 inline-flex min-h-[44px] items-center border border-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6AE70] hover:bg-[#D6AE70] hover:text-[#090807]"
        >
          Return to Collections
        </RouterLink>
      </div>
    );
  }

  const selectedVariant = product.variants[selectedVariantIdx] ?? product.variants[0];
  const currentImage = product.images[selectedImageIdx] ?? product.images[0];
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id);

  const handleAdd = () => {
    addToCart(product, selectedVariant, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#090807] pt-24 pb-24 sm:pt-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#D6AE70]/15 pb-5">
          <div className="flex items-center gap-3 font-sans text-xs tracking-[0.16em] uppercase">
            <RouterLink
              href="/collections"
              className="inline-flex items-center gap-2 text-[#D6AE70] transition-colors hover:text-[#F5EBDD]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Collections</span>
            </RouterLink>
            <span className="text-[#F5EBDD]/35" aria-hidden="true">
              /
            </span>
            <span className="text-[#F5EBDD]/70">{product.title}</span>
          </div>

          <span className="font-sans text-xs tracking-[0.14em] uppercase text-[#F5EBDD]/55">
            {product.featuredNote}
          </span>
        </div>

        {/* Sticky Gallery Left + Purchase Module Right */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#D6AE70]/20 bg-[#21140F]">
                <img
                  src={currentImage?.src}
                  alt={currentImage?.alt ?? product.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-4 grid grid-cols-3 gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={`${product.id}-img-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View photo ${idx + 1} for ${product.title}`}
                    className={`relative aspect-[4/3] overflow-hidden border transition-all ${
                      idx === selectedImageIdx
                        ? 'border-[#D6AE70]'
                        : 'border-[#D6AE70]/15 opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border-b border-[#D6AE70]/15 pb-6">
              <div className="flex items-center gap-2 font-sans text-xs tracking-[0.2em] uppercase text-[#D6AE70]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{selectedVariant.sku}</span>
              </div>

              <h1 className="mt-3 font-serif text-4xl font-medium text-[#F5EBDD] sm:text-5xl">
                {product.title}
              </h1>

              <p className="mt-1 font-serif text-lg italic text-[#D6AE70]/90">
                {product.subtitle}
              </p>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-mono text-2xl font-medium tabular-nums text-[#F5EBDD]">
                  ${selectedVariant.price}.00
                </span>
                <span className="font-sans text-xs text-[#F5EBDD]/60">
                  {selectedVariant.servings} · Demo Inventory ({selectedVariant.inventoryQuantity})
                </span>
              </div>
            </div>

            <div className="py-6">
              <p className="font-sans text-sm leading-relaxed text-[#F5EBDD]/85 sm:text-base">
                {product.editorialDescription}
              </p>

              <div className="mt-5">
                <p className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#D6AE70]">
                  Tasting Notes
                </p>
                <p className="mt-2 font-sans text-sm text-[#F5EBDD]/80">
                  {product.tastingNotes.join(' · ')}
                </p>
              </div>
            </div>

            {/* Variant & Size Selector */}
            <div className="border-t border-[#D6AE70]/15 py-6">
              <p className="mb-3 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70]">
                Select Format &amp; Weight
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {product.variants.map((variant, idx) => {
                  const isSelected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`flex min-h-[56px] flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'border-[#D6AE70] bg-[#D6AE70] text-[#090807]'
                          : 'border-[#D6AE70]/25 bg-[#21140F]/60 text-[#F5EBDD] hover:border-[#D6AE70]'
                      }`}
                    >
                      <span className="font-mono text-xs font-medium tabular-nums">
                        {variant.weightGrams}g — ${variant.price}
                      </span>
                      <span
                        className={`mt-0.5 text-[11px] ${
                          isSelected ? 'text-[#090807]/80' : 'text-[#F5EBDD]/65'
                        }`}
                      >
                        {variant.servings}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Quantity + Add to Cart */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="flex min-h-[48px] items-center justify-between border border-[#D6AE70]/30 bg-[#21140F]/60 px-2 sm:w-36">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD] hover:text-[#D6AE70]"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#F5EBDD]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD] hover:text-[#D6AE70]"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAdd}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
                >
                  {justAdded ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <span>
                      Add to Cart — ${(selectedVariant.price * quantity).toFixed(2)}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Ingredients & Brewing Specs */}
            <div className="border-t border-[#D6AE70]/15 py-6">
              <p className="mb-3 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70]">
                Ingredients
              </p>
              <ul className="mb-6 space-y-1.5 font-sans text-sm text-[#F5EBDD]/80">
                {product.ingredientsSummary.map((ing) => (
                  <li key={ing}>— {ing}</li>
                ))}
              </ul>

              <p className="mb-4 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70]">
                Brewing Instructions
              </p>
              <dl className="grid grid-cols-2 gap-4 text-sm">
                <div className="border border-[#D6AE70]/15 bg-[#21140F]/40 p-3.5">
                  <dt className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#F5EBDD]/55">
                    Ratio
                  </dt>
                  <dd className="mt-1 font-sans text-xs text-[#F5EBDD]">
                    {product.brewingRitual.waterAndMilk}
                  </dd>
                </div>
                <div className="border border-[#D6AE70]/15 bg-[#21140F]/40 p-3.5">
                  <dt className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#F5EBDD]/55">
                    Temperature
                  </dt>
                  <dd className="mt-1 font-sans text-xs text-[#F5EBDD]">
                    {product.brewingRitual.temperature}
                  </dd>
                </div>
                <div className="border border-[#D6AE70]/15 bg-[#21140F]/40 p-3.5">
                  <dt className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#F5EBDD]/55">
                    Simmer Time
                  </dt>
                  <dd className="mt-1 font-sans text-xs text-[#F5EBDD]">
                    {product.brewingRitual.steepTime}
                  </dd>
                </div>
                <div className="border border-[#D6AE70]/15 bg-[#21140F]/40 p-3.5">
                  <dt className="font-sans text-[11px] tracking-[0.14em] uppercase text-[#F5EBDD]/55">
                    Yield
                  </dt>
                  <dd className="mt-1 font-sans text-xs text-[#F5EBDD]">
                    {product.brewingRitual.yield}
                  </dd>
                </div>
              </dl>

              <p className="mt-5 font-sans text-xs leading-relaxed text-[#F5EBDD]/60">
                {product.originStory}
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20 border-t border-[#D6AE70]/15 pt-12">
          <p className="mb-6 font-sans text-xs font-medium tracking-[0.22em] uppercase text-[#D6AE70]">
            Related Blends
          </p>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {relatedProducts.map((rel) => (
              <RouterLink
                key={rel.id}
                href={`/products/${rel.handle}`}
                className="group flex items-center gap-4 border border-[#D6AE70]/15 bg-[#21140F]/40 p-3 text-left transition-colors hover:border-[#D6AE70]/50"
              >
                <img
                  src={rel.images[0]?.src}
                  alt={rel.title}
                  className="h-20 w-20 object-cover bg-[#090807]"
                />
                <div>
                  <p className="font-serif text-lg font-medium text-[#F5EBDD] group-hover:text-[#D6AE70]">
                    {rel.title}
                  </p>
                  <p className="mt-0.5 font-sans text-xs text-[#F5EBDD]/65">
                    {rel.subtitle} · From ${rel.variants[0]?.price}
                  </p>
                </div>
              </RouterLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
