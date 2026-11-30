import React, { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import { useRouter } from '../../hooks/useRouter';
import { prepareStorefrontCheckout } from '../../lib/shopify';

export function CartDrawer() {
  const {
    items,
    itemCount,
    subtotal,
    estimatedShipping,
    total,
    freeShippingThreshold,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const { navigate } = useRouter();
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!isCartOpen) {
      setCheckoutNotice(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeCart, isCartOpen]);

  if (!isCartOpen) return null;

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#090807]/85"
      onClick={closeCart}
    >
      <aside
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[#D6AE70]/20 bg-[#21140F] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#D6AE70]/15 px-6 py-5">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-4 w-4 text-[#D6AE70]" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium text-[#F5EBDD]">
              Your Bag
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#D6AE70]">
              ({itemCount})
            </span>
          </div>

          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 items-center justify-center text-[#F5EBDD]/75 transition-colors hover:text-[#D6AE70]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Complimentary Shipping Meter */}
        <div className="border-b border-[#D6AE70]/10 bg-[#090807]/40 px-6 py-3.5">
          <p className="font-sans text-xs text-[#F5EBDD]/80">
            {remainingForFreeShipping === 0 && subtotal > 0 ? (
              <span className="text-[#D6AE70]">
                Complimentary courier delivery unlocked.
              </span>
            ) : (
              <>
                Add{' '}
                <span className="font-mono tabular-nums text-[#D6AE70]">
                  ${remainingForFreeShipping.toFixed(2)}
                </span>{' '}
                more for complimentary courier delivery.
              </>
            )}
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden bg-[#F5EBDD]/10">
            <div
              style={{ width: `${shippingProgress}%` }}
              className="h-full bg-[#D6AE70] transition-all duration-300"
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-serif text-2xl text-[#F5EBDD]">
                Your tea caddy awaits.
              </p>
              <p className="mt-2 max-w-xs font-sans text-sm text-[#F5EBDD]/65">
                Explore our single-estate Assam and whole-spice blends to begin your ritual.
              </p>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/collections');
                }}
                className="mt-6 border border-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#D6AE70] transition-colors hover:bg-[#D6AE70] hover:text-[#090807]"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#D6AE70]/15">
              {items.map((item) => (
                <li key={item.variantId} className="flex gap-4 py-5 first:pt-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-20 shrink-0 object-cover bg-[#090807]"
                  />

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <button
                          type="button"
                          onClick={() => {
                            closeCart();
                            navigate(`/products/${item.handle}`);
                          }}
                          className="text-left font-serif text-lg font-medium text-[#F5EBDD] hover:text-[#D6AE70]"
                        >
                          {item.title}
                        </button>
                        <p className="mt-0.5 font-sans text-xs text-[#F5EBDD]/65">
                          {item.variantLabel}
                        </p>
                      </div>
                      <p className="font-mono text-sm font-medium tabular-nums text-[#F5EBDD]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="flex items-center border border-[#D6AE70]/25 bg-[#090807]/40">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#F5EBDD]/80 transition-colors hover:text-[#D6AE70]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums text-[#F5EBDD]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="inline-flex h-9 w-9 items-center justify-center text-[#F5EBDD]/80 transition-colors hover:text-[#D6AE70]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.variantId)}
                        aria-label={`Remove ${item.title}`}
                        className="inline-flex h-9 items-center gap-1.5 px-2 font-sans text-xs text-[#F5EBDD]/55 transition-colors hover:text-[#D6AE70]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer / Subtotal & Total */}
        {items.length > 0 && (
          <div className="border-t border-[#D6AE70]/20 bg-[#090807]/60 px-6 py-6">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="font-sans text-[#F5EBDD]/70">Subtotal</span>
                <span className="font-mono tabular-nums text-[#F5EBDD]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-sans text-[#F5EBDD]/70">Estimated Delivery</span>
                <span className="font-mono tabular-nums text-[#F5EBDD]">
                  {estimatedShipping === 0 ? 'Complimentary' : `$${estimatedShipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#D6AE70]/15 pt-2.5">
                <span className="font-sans font-medium text-[#F5EBDD]">Estimated Total</span>
                <span className="font-mono text-lg font-medium tabular-nums text-[#D6AE70]">
                  ${total.toFixed(2)}
                </span>
              </div>
            </div>

            {checkoutNotice && (
              <div className="mt-4 border border-[#D6AE70]/35 bg-[#382116]/60 p-3.5 font-sans text-xs leading-relaxed text-[#F5EBDD]">
                {checkoutNotice}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleCheckoutPreview}
                className="min-h-[46px] w-full bg-[#D6AE70] px-6 py-3 font-sans text-xs font-semibold tracking-[0.18em] uppercase text-[#090807] transition-colors hover:bg-[#F5EBDD]"
              >
                Preview Demo Checkout
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    navigate('/cart');
                  }}
                  className="min-h-[40px] border border-[#D6AE70]/30 px-3 py-2 font-sans text-xs tracking-[0.14em] uppercase text-[#F5EBDD] transition-colors hover:border-[#D6AE70] hover:text-[#D6AE70]"
                >
                  Full Cart Page
                </button>
                <button
                  type="button"
                  onClick={clearCart}
                  className="min-h-[40px] border border-[#D6AE70]/20 px-3 py-2 font-sans text-xs tracking-[0.14em] uppercase text-[#F5EBDD]/65 transition-colors hover:border-[#D6AE70]/50 hover:text-[#F5EBDD]"
                >
                  Clear Bag
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
