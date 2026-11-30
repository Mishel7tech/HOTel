import React, { useEffect, useState } from 'react';
import { ArrowRight, Check, Minus, Plus, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useRouter } from '../../hooks/useRouter';

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addToCart } = useCart();
  const { navigate } = useRouter();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSelectedVariantIdx(0);
    setQuantity(1);
    setAdded(false);
  }, [quickViewProduct?.id]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuickView();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeQuickView, quickViewProduct]);

  if (!quickViewProduct) return null;

  const variant =
    quickViewProduct.variants[selectedVariantIdx] ?? quickViewProduct.variants[0];

  const handleAdd = () => {
    addToCart(quickViewProduct, variant, quantity);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      closeQuickView();
    }, 900);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view ${quickViewProduct.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#090807]/90 p-4 sm:p-6"
      onClick={closeQuickView}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-[#D6AE70]/25 bg-[#21140F] shadow-2xl md:grid-cols-12"
      >
        <div className="relative aspect-[4/3] bg-[#090807] md:col-span-6 md:aspect-auto md:h-full">
          <img
            src={quickViewProduct.images[0]?.src}
            alt={quickViewProduct.images[0]?.alt ?? quickViewProduct.title}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-sans text-xs tracking-[0.18em] uppercase text-[#D6AE70]">
                  {quickViewProduct.category} · {variant.sku}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-medium text-[#F5EBDD]">
                  {quickViewProduct.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeQuickView}
                aria-label="Close quick view"
                className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD]/70 hover:text-[#D6AE70]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 font-mono text-xl font-medium tabular-nums text-[#F5EBDD]">
              ${variant.price}.00
            </p>

            <p className="mt-4 font-sans text-sm leading-relaxed text-[#F5EBDD]/80">
              {quickViewProduct.shortDescription}
            </p>

            <div className="mt-6">
              <p className="mb-2 font-sans text-xs tracking-[0.16em] uppercase text-[#D6AE70]">
                Size — {variant.servings}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {quickViewProduct.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`min-h-[40px] border px-2 py-2 font-mono text-xs tabular-nums transition-colors ${
                      idx === selectedVariantIdx
                        ? 'border-[#D6AE70] bg-[#D6AE70] font-medium text-[#090807]'
                        : 'border-[#D6AE70]/25 bg-[#090807]/50 text-[#F5EBDD] hover:border-[#D6AE70]'
                    }`}
                  >
                    {v.weightGrams}g
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-[#D6AE70]/15 pt-6">
            <div className="flex gap-3">
              <div className="flex min-h-[44px] w-32 items-center justify-between border border-[#D6AE70]/30 bg-[#090807]/50 px-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-9 w-9 items-center justify-center text-[#F5EBDD] hover:text-[#D6AE70]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono text-sm tabular-nums text-[#F5EBDD]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-9 w-9 items-center justify-center text-[#F5EBDD] hover:text-[#D6AE70]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#D6AE70] px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Added</span>
                  </>
                ) : (
                  <span>Add to Cart</span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                const handle = quickViewProduct.handle;
                closeQuickView();
                navigate(`/products/${handle}`);
              }}
              className="inline-flex min-h-[40px] w-full items-center justify-center gap-2 border border-[#D6AE70]/25 px-4 py-2 font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#D6AE70] transition-colors hover:border-[#D6AE70] hover:text-[#F5EBDD]"
            >
              <span>View Full Product Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
