import { COLLECTIONS, getCollectionBySlug, type Collection } from '../data/collections';
import { getProductByHandle, PRODUCTS, SHOPIFY_STOREFRONT_CONFIG, type Product } from '../data/products';

export interface ShopifyMoney {
  amount: string;
  currencyCode: 'USD';
}

export interface StorefrontCartLineInput {
  merchandiseId: string;
  quantity: number;
}

export interface ShopifyCustomerProfile {
  id: string;
  displayName: string;
  email: string;
  defaultAddress: string;
  isDemoAccount: true;
}

export interface ShopifyOrderRecord {
  id: string;
  orderNumber: string;
  processedAt: string;
  fulfillmentStatus: string;
  total: number;
  itemsSummary: string;
}

export interface StorefrontCheckoutPreview {
  mode: 'demo' | 'shopify';
  checkoutUrl: string | null;
  message: string;
}

/**
 * Shopify Storefront API service layer.
 * Uses local editable demo data until VITE_SHOPIFY_STORE_DOMAIN and
 * VITE_SHOPIFY_STOREFRONT_TOKEN are provided.
 */
export async function fetchStorefrontCollection(
  handle: string = 'all'
): Promise<{ collection: Collection | undefined; products: Product[] }> {
  const collection = getCollectionBySlug(handle) ?? COLLECTIONS[0];
  if (!collection) return { collection: undefined, products: PRODUCTS };

  const products = PRODUCTS.filter((p) =>
    collection.productHandles.includes(p.handle)
  );
  return { collection, products };
}

export async function fetchStorefrontProduct(handle: string): Promise<Product | undefined> {
  return getProductByHandle(handle);
}

export function prepareStorefrontCheckout(
  lines: StorefrontCartLineInput[]
): StorefrontCheckoutPreview {
  if (!SHOPIFY_STOREFRONT_CONFIG.storeDomain || lines.length === 0) {
    return {
      mode: 'demo',
      checkoutUrl: null,
      message:
        'Demo Storefront Mode: No payment gateway is connected. Connect your Shopify Storefront API token and domain to launch live checkout.',
    };
  }

  return {
    mode: 'shopify',
    checkoutUrl: `https://${SHOPIFY_STOREFRONT_CONFIG.storeDomain}/cart`,
    message: 'Prepared Shopify Storefront cart redirect.',
  };
}

export const DEMO_CUSTOMER_TEMPLATE: ShopifyCustomerProfile = {
  id: 'gid://shopify/Customer/demo-guest',
  displayName: 'Guest Tasting Member (Demo)',
  email: 'guest@chai-atelier.demo',
  defaultAddress: 'Demo Profile · Connect Shopify Customer Account API',
  isDemoAccount: true,
};
