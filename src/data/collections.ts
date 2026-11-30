export interface Collection {
  id: string;
  slug: 'all' | 'masala-chai' | 'premium-tea';
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  productHandles: string[];
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/all',
    slug: 'all',
    title: 'All Tea & Chai Blends',
    subtitle: 'The Complete Atelier Archive',
    description:
      'Single-estate Upper Assam leaves and freshly cracked whole Indian spices, small-batch sealed for stovetop brewing.',
    heroImage: '/images/posters/scene1_poster.jpg',
    productHandles: [
      'classic-masala-chai',
      'ginger-chai',
      'elaichi-chai',
      'premium-assam-tea',
    ],
  },
  {
    id: 'gid://shopify/Collection/masala-chai',
    slug: 'masala-chai',
    title: 'Masala Chai Collection',
    subtitle: 'Whole-Spice Stovetop Blends',
    description:
      'Aromatic blends pairing malty Assam leaves with green cardamom, heirloom Meghalaya ginger, Malabar cinnamon, and clove.',
    heroImage: '/images/posters/scene3_poster.jpg',
    productHandles: ['classic-masala-chai', 'ginger-chai', 'elaichi-chai'],
  },
  {
    id: 'gid://shopify/Collection/premium-tea',
    slug: 'premium-tea',
    title: 'Premium Tea Collection',
    subtitle: 'Single-Estate & Aromatic Reserves',
    description:
      'Unblended second-flush Assam harvests and minimalist cardamom infusions crafted for clarity, depth, and copper liquor.',
    heroImage: '/images/posters/scene2_poster.jpg',
    productHandles: ['premium-assam-tea', 'elaichi-chai'],
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
