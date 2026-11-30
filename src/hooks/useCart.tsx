import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Product, ProductVariant } from '../data/products';
import {
  calculateCartTotals,
  FREE_SHIPPING_THRESHOLD,
  loadPersistedCart,
  persistCart,
  type CartItem,
} from '../store/cart-store';

export type { CartItem };

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  estimatedShipping: number;
  total: number;
  freeShippingThreshold: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (product: Product, variant: ProductVariant, quantity?: number) => void;
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadPersistedCart);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    persistCart(items);
  }, [items]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);
  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const openQuickView = useCallback((product: Product) => setQuickViewProduct(product), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);

  const addToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity = 1) => {
      const safeQty = Math.max(1, quantity);
      setItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.variantId === variant.id);
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + safeQty,
          };
          return updated;
        }
        return [
          ...prev,
          {
            productId: product.id,
            handle: product.handle,
            title: product.title,
            variantId: variant.id,
            variantLabel: variant.label,
            sku: variant.sku,
            price: variant.price,
            image: product.images[0]?.src ?? '',
            quantity: safeQty,
          },
        ];
      });
      setIsCartOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.variantId !== variantId);
      }
      return prev.map((item) =>
        item.variantId === variantId ? { ...item, quantity } : item
      );
    });
  }, []);

  const removeItem = useCallback((variantId: string) => {
    setItems((prev) => prev.filter((item) => item.variantId !== variantId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => calculateCartTotals(items), [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: totals.itemCount,
      subtotal: totals.subtotal,
      estimatedShipping: totals.estimatedShipping,
      total: totals.total,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openQuickView,
      closeQuickView,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totals,
      isCartOpen,
      isSearchOpen,
      quickViewProduct,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openQuickView,
      closeQuickView,
      addToCart,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
