import React, { useState } from 'react';
import { ArrowLeft, Minus, Plus, Trash2 } from 'lucide-react';
import { RouterLink } from '../components/common/RouterLink';
import { useCart } from '../hooks/useCart';
import { prepareStorefrontCheckout } from '../lib/shopify';

export function CartPage() {
  const {
    items,
    subtotal,
    estimatedShipping,
    total,
    freeShippingThreshold,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);

  const handleCheckoutPreview = () => {
    const preview = prepareStorefrontCheckout(
      items.map((item) => ({
        merchandiseId: item.variantId,
        quantity: item.quantity,
      }))
    );
    setCheckoutNotice(preview.message);
  };

  return (
    <div className="min-h-screen bg-[#090807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D6AE70]/15 pb-8">
          <div>
            <p className="mb-3 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
              Shopping Bag
            </p>
            <h1 className="font-serif text-4xl font-medium text-[#F5EBDD] sm:text-5xl">
              Your Selection
            </h1>
          </div>

          <RouterLink
            href="/collections"
            className="inline-flex min-h-[44px] items-center gap-2 font-sans text-xs font-medium tracking-[0.18em] uppercase text-[#D6AE70] transition-colors hover:text-[#F5EBDD]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Continue Shopping</span>
          </RouterLink>
        </div>

        {items.length === 0 ? (
          <div className="my-16 border border-[#D6AE70]/20 bg-[#21140F]/45 p-12 text-center">
            <h2 className="font-serif text-3xl text-[#F5EBDD]">
              Your tea bag is currently empty.
            </h2>
            <p className="mx-auto mt-3 max-w-md font-sans text-sm text-[#F5EBDD]/70">
              Browse our single-estate Assam leaves and whole-spice masala blends to begin your stovetop ritual.
            </p>
            <RouterLink
              href="/collections"
              className="mt-8 inline-flex min-h-[48px] items-center bg-[#D6AE70] px-7 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
            >
              Explore Collections
            </RouterLink>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Itemized List */}
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#D6AE70]/15 border-b border-[#D6AE70]/15">
                {items.map((item) => (
                  <div
                    key={item.variantId}
                    className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="flex items-center gap-5">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-28 w-24 shrink-0 object-cover bg-[#21140F]"
                      />
                      <div>
                        <RouterLink
                          href={`/products/${item.handle}`}
                          className="font-serif text-2xl font-medium text-[#F5EBDD] hover:text-[#D6AE70]"
                        >
                          {item.title}
                        </RouterLink>
                        <p className="mt-1 font-sans text-xs text-[#F5EBDD]/65">
                          {item.variantLabel} · <span className="font-mono">{item.sku}</span>
                        </p>
                        <p className="mt-2 font-mono text-sm tabular-nums text-[#D6AE70]">
                          ${item.price}.00 each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-6 sm:justify-end">
                      <div className="flex items-center border border-[#D6AE70]/25 bg-[#21140F]/60">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label={`Decrease quantity for ${item.title}`}
                          className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD] hover:text-[#D6AE70]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-10 text-center font-mono text-sm tabular-nums text-[#F5EBDD]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label={`Increase quantity for ${item.title}`}
                          className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD] hover:text-[#D6AE70]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="w-20 text-right font-mono text-base font-medium tabular-nums text-[#F5EBDD]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD]/55 hover:text-[#D6AE70]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="font-sans text-xs tracking-[0.16em] uppercase text-[#F5EBDD]/60 hover:text-[#D6AE70]"
                >
                  Clear Entire Bag
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="border border-[#D6AE70]/20 bg-[#21140F]/70 p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-medium text-[#F5EBDD]">
                  Order Summary
                </h2>

                <p className="mt-3 font-sans text-xs text-[#F5EBDD]/70">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary courier delivery unlocked.'
                    : `Add $${remainingForFreeShipping.toFixed(2)} more for complimentary delivery.`}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#D6AE70]/15 pt-6 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#F5EBDD]/75">Subtotal</dt>
                    <dd className="font-mono tabular-nums text-[#F5EBDD]">
                      ${subtotal.toFixed(2)}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#F5EBDD]/75">Estimated Delivery</dt>
                    <dd className="font-mono tabular-nums text-[#F5EBDD]">
                      {estimatedShipping === 0 ? 'Complimentary' : `$${estimatedShipping.toFixed(2)}`}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-[#D6AE70]/15 pt-3 text-base font-medium">
                    <dt className="text-[#F5EBDD]">Estimated Total</dt>
                    <dd className="font-mono tabular-nums text-[#D6AE70]">
                      ${total.toFixed(2)}
                    </dd>
                  </div>
                </dl>

                {checkoutNotice && (
                  <div className="mt-5 border border-[#D6AE70]/35 bg-[#090807]/70 p-4 font-sans text-xs leading-relaxed text-[#F5EBDD]">
                    {checkoutNotice}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleCheckoutPreview}
                  className="mt-6 min-h-[48px] w-full bg-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
                >
                  Preview Demo Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
