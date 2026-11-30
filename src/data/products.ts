export interface ProductVariant {
  id: string;
  label: string;
  weightGrams: number;
  servings: string;
  price: number;
  sku: string;
  availableForSale: boolean;
  inventoryQuantity: number;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle: string;
  category: string;
  collectionSlugs: ('masala-chai' | 'premium-tea')[];
  shortDescription: string;
  editorialDescription: string;
  ingredientsSummary: string[];
  tastingNotes: string[];
  brewingRitual: {
    waterAndMilk: string;
    temperature: string;
    steepTime: string;
    yield: string;
  };
  originStory: string;
  featuredNote: string;
  bestsellerRank: number;
  images: {
    src: string;
    alt: string;
  }[];
  variants: ProductVariant[];
}

export const SHOPIFY_STOREFRONT_CONFIG = {
  isDemoMode: true,
  storeDomain: import.meta.env.VITE_SHOPIFY_STORE_DOMAIN || '',
  apiVersion: '2025-01',
};

/**
 * Editable demo product catalog structured for Shopify Storefront API integration.
 */
export const PRODUCTS: Product[] = [
  {
    id: 'gid://shopify/Product/chai-classic-masala',
    handle: 'classic-masala-chai',
    title: 'Classic Masala Chai',
    subtitle: 'Signature Five-Spice Reserve',
    category: 'Masala Chai',
    collectionSlugs: ['masala-chai'],
    shortDescription:
      'Full-bodied second-flush Assam balanced with freshly crushed green cardamom, heirloom ginger, Malabar cinnamon, and clove.',
    editorialDescription:
      'Our flagship expression honours the rhythm of traditional Indian stovetop brewing. Bold malty Assam leaves form an architectural base for whole spices cracked in small batches, yielding a cup that opens bright with cardamom and settles into warm, velvety depth.',
    ingredientsSummary: [
      'Second-Flush Upper Assam Black Tea',
      'Idukki Green Cardamom Pods',
      'Meghalaya Heirloom Ginger',
      'Malabar True Cinnamon',
      'Kanyakumari Whole Cloves',
    ],
    tastingNotes: ['Malty Assam', 'Green Cardamom', 'Toasted Cinnamon', 'Warm Clove'],
    brewingRitual: {
      waterAndMilk: '120 ml water · 120 ml whole milk',
      temperature: '98°C gentle simmer',
      steepTime: '4 to 5 minutes',
      yield: '1 generous glass (2 tsp)',
    },
    originStory:
      'Blended from single-origin Upper Assam leaves harvested in June and spices sourced directly from Southern Indian family estates.',
    featuredNote: 'House Signature · Demo Product',
    bestsellerRank: 1,
    images: [
      {
        src: '/images/products/classic_masala.jpg',
        alt: 'Classic Masala Chai served in an iconic fluted glass surrounded by rising steam and whole spices',
      },
      {
        src: '/images/products/copper_brew.jpg',
        alt: 'Classic Masala Chai simmering in a hand-hammered copper saucepan',
      },
      {
        src: '/images/products/floating_spices.jpg',
        alt: 'Whole cardamom, cinnamon, and Assam leaves swirling around a warm glass of masala chai',
      },
    ],
    variants: [
      {
        id: 'gid://shopify/ProductVariant/classic-100g',
        label: '100g Keepsake Tin',
        weightGrams: 100,
        servings: 'Approx. 25 cups',
        price: 28,
        sku: 'CHAI-MC-100',
        availableForSale: true,
        inventoryQuantity: 42,
      },
      {
        id: 'gid://shopify/ProductVariant/classic-250g',
        label: '250g Reserve Caddy',
        weightGrams: 250,
        servings: 'Approx. 65 cups',
        price: 58,
        sku: 'CHAI-MC-250',
        availableForSale: true,
        inventoryQuantity: 28,
      },
      {
        id: 'gid://shopify/ProductVariant/classic-500g',
        label: '500g Atelier Refill',
        weightGrams: 500,
        servings: 'Approx. 130 cups',
        price: 104,
        sku: 'CHAI-MC-500',
        availableForSale: true,
        inventoryQuantity: 15,
      },
    ],
  },
  {
    id: 'gid://shopify/Product/chai-ginger',
    handle: 'ginger-chai',
    title: 'Ginger Chai',
    subtitle: 'Highland Adrak Infusion',
    category: 'Masala Chai',
    collectionSlugs: ['masala-chai'],
    shortDescription:
      'Vibrant Meghalaya ginger root layered over brisk Assam black tea for a brisk, warming cup with clean spice clarity.',
    editorialDescription:
      'Inspired by monsoon mornings and brass-kettle roadside rituals, Ginger Chai pairs high-zingerone highland ginger with robust Assam leaf. The heat arrives cleanly on the palate without sharpness, lifted by a whisper of crushed green cardamom.',
    ingredientsSummary: [
      'Second-Flush Upper Assam Black Tea',
      'Slow-Dried Meghalaya Ginger Rhizome',
      'Crushed Green Cardamom',
    ],
    tastingNotes: ['Heirloom Ginger', 'Crisp Black Tea', 'Subtle Citrus', 'Caramelized Milk'],
    brewingRitual: {
      waterAndMilk: '130 ml water · 110 ml whole milk',
      temperature: '98°C rolling simmer',
      steepTime: '5 minutes',
      yield: '1 generous glass (2 tsp)',
    },
    originStory:
      'Slow-dried organic ginger from the misty slopes of Meghalaya, blended within 48 hours of milling.',
    featuredNote: 'Seasonal Favourite · Demo Product',
    bestsellerRank: 2,
    images: [
      {
        src: '/images/products/ginger_chai.jpg',
        alt: 'Fresh ginger root, golden Assam tea leaf, and cardamom pods rising above a copper brewing pot',
      },
      {
        src: '/images/ingredients/ginger.jpg',
        alt: 'Close-up of heirloom ginger rhizome and cardamom',
      },
      {
        src: '/images/products/classic_masala.jpg',
        alt: 'Steaming glass of freshly brewed Ginger Chai',
      },
    ],
    variants: [
      {
        id: 'gid://shopify/ProductVariant/ginger-100g',
        label: '100g Keepsake Tin',
        weightGrams: 100,
        servings: 'Approx. 25 cups',
        price: 30,
        sku: 'CHAI-GC-100',
        availableForSale: true,
        inventoryQuantity: 36,
      },
      {
        id: 'gid://shopify/ProductVariant/ginger-250g',
        label: '250g Reserve Caddy',
        weightGrams: 250,
        servings: 'Approx. 65 cups',
        price: 62,
        sku: 'CHAI-GC-250',
        availableForSale: true,
        inventoryQuantity: 22,
      },
      {
        id: 'gid://shopify/ProductVariant/ginger-500g',
        label: '500g Atelier Refill',
        weightGrams: 500,
        servings: 'Approx. 130 cups',
        price: 110,
        sku: 'CHAI-GC-500',
        availableForSale: true,
        inventoryQuantity: 11,
      },
    ],
  },
  {
    id: 'gid://shopify/Product/chai-elaichi',
    handle: 'elaichi-chai',
    title: 'Elaichi Chai',
    subtitle: 'Idukki Green Cardamom',
    category: 'Aromatic Tea',
    collectionSlugs: ['masala-chai', 'premium-tea'],
    shortDescription:
      'Silk-smooth Assam tea perfumed exclusively with hand-split green cardamom pods for a luminous, floral finish.',
    editorialDescription:
      'Minimalist and deeply aromatic, Elaichi Chai lets a single spice shine. Plump 8mm Idukki cardamom pods are cracked just before sealing so their sweet botanical oils infuse the milk into a creamy, perfumed elixir.',
    ingredientsSummary: [
      'Second-Flush Upper Assam Black Tea',
      'Extra-Bold Idukki Green Cardamom',
    ],
    tastingNotes: ['Green Cardamom', 'Sweet Cream', 'Honeyed Malt', 'Eucalyptus Whisper'],
    brewingRitual: {
      waterAndMilk: '110 ml water · 130 ml whole milk',
      temperature: '95°C gentle steep',
      steepTime: '4 minutes',
      yield: '1 generous glass (2 tsp)',
    },
    originStory:
      'Crafted with shade-grown Alleppey Green Extra Bold cardamom pods from Kerala’s Western Ghats.',
    featuredNote: 'Aromatic Pure · Demo Product',
    bestsellerRank: 3,
    images: [
      {
        src: '/images/products/elaichi_chai.jpg',
        alt: 'Velvety glass of Elaichi Chai framed by green and black cardamom pods',
      },
      {
        src: '/images/ingredients/cardamom.jpg',
        alt: 'Whole green cardamom pods floating in warm aromatic steam',
      },
      {
        src: '/images/products/vortex_gold.jpg',
        alt: 'Golden Assam tea leaf and suspended spice aromatics',
      },
    ],
    variants: [
      {
        id: 'gid://shopify/ProductVariant/elaichi-100g',
        label: '100g Keepsake Tin',
        weightGrams: 100,
        servings: 'Approx. 25 cups',
        price: 32,
        sku: 'CHAI-EC-100',
        availableForSale: true,
        inventoryQuantity: 31,
      },
      {
        id: 'gid://shopify/ProductVariant/elaichi-250g',
        label: '250g Reserve Caddy',
        weightGrams: 250,
        servings: 'Approx. 65 cups',
        price: 66,
        sku: 'CHAI-EC-250',
        availableForSale: true,
        inventoryQuantity: 19,
      },
      {
        id: 'gid://shopify/ProductVariant/elaichi-500g',
        label: '500g Atelier Refill',
        weightGrams: 500,
        servings: 'Approx. 130 cups',
        price: 118,
        sku: 'CHAI-EC-500',
        availableForSale: true,
        inventoryQuantity: 9,
      },
    ],
  },
  {
    id: 'gid://shopify/Product/chai-premium-assam',
    handle: 'premium-assam-tea',
    title: 'Premium Assam Tea',
    subtitle: 'Single-Estate Second Flush',
    category: 'Premium Tea',
    collectionSlugs: ['premium-tea'],
    shortDescription:
      'Unblended golden-tipped Assam loose leaf prized for velvety depth, roasted malt character, and extraordinary clarity.',
    editorialDescription:
      'For purists and bespoke home blenders, our Premium Assam Tea showcases the unmistakable richness of late-spring Upper Assam harvests. Steep black for a brisk morning infusion or simmer with milk and raw jaggery for traditional kadak chai.',
    ingredientsSummary: ['100% Single-Estate Upper Assam Loose Leaf (FTGFOP1)'],
    tastingNotes: ['Golden Malt', 'Dark Caramel', 'Toasted Oak', 'Velvet Tannin'],
    brewingRitual: {
      waterAndMilk: '220 ml water (or 50/50 with milk)',
      temperature: '96°C infusion',
      steepTime: '3.5 minutes',
      yield: '1 generous cup (1.5 tsp)',
    },
    originStory:
      'Single-garden lot hand-plucked in Upper Assam and vacuum-sealed at origin to lock in fresh second-flush aromatics.',
    featuredNote: 'Single Estate · Demo Product',
    bestsellerRank: 4,
    images: [
      {
        src: '/images/products/premium_assam.jpg',
        alt: 'Golden backlit Assam tea leaf gleaming amid warm amber particles',
      },
      {
        src: '/images/ingredients/assam_leaves.jpg',
        alt: 'Close-up of dew-kissed golden Assam tea leaf',
      },
      {
        src: '/images/products/copper_brew.jpg',
        alt: 'Rich amber Assam liquor simmering inside a copper saucepan',
      },
    ],
    variants: [
      {
        id: 'gid://shopify/ProductVariant/assam-100g',
        label: '100g Keepsake Tin',
        weightGrams: 100,
        servings: 'Approx. 30 cups',
        price: 26,
        sku: 'CHAI-PA-100',
        availableForSale: true,
        inventoryQuantity: 54,
      },
      {
        id: 'gid://shopify/ProductVariant/assam-250g',
        label: '250g Reserve Caddy',
        weightGrams: 250,
        servings: 'Approx. 75 cups',
        price: 54,
        sku: 'CHAI-PA-250',
        availableForSale: true,
        inventoryQuantity: 34,
      },
      {
        id: 'gid://shopify/ProductVariant/assam-500g',
        label: '500g Atelier Refill',
        weightGrams: 500,
        servings: 'Approx. 150 cups',
        price: 96,
        sku: 'CHAI-PA-500',
        availableForSale: true,
        inventoryQuantity: 17,
      },
    ],
  },
];

export function getProductByHandle(handle: string): Product | undefined {
  return PRODUCTS.find((item) => item.handle === handle);
}
