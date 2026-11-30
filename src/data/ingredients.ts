export interface IngredientItem {
  id: string;
  number: string;
  name: string;
  origin: string;
  botanicalName: string;
  role: string;
  description: string;
  image: string;
  alt: string;
}

export type TraditionalIngredientKey =
  | 'assam-tea'
  | 'fresh-ginger'
  | 'green-cardamom'
  | 'cinnamon'
  | 'cloves'
  | 'black-pepper'
  | 'milk'
  | 'water'
  | 'jaggery';

export type FloatingIngredientKey =
  | TraditionalIngredientKey
  | 'star-anise'
  | 'nutmeg'
  | 'fennel';

export interface TraditionalChaiIngredient {
  key: FloatingIngredientKey;
  number: string;
  ingredient: string;
  hindiName: string;
  purpose: string;
  sensoryDetail: string;
}

export const TRADITIONAL_CHAI_INGREDIENTS: TraditionalChaiIngredient[] = [
  {
    key: 'assam-tea',
    number: '01',
    ingredient: 'Assam black tea leaves',
    hindiName: 'Assam Chai Patti',
    purpose: 'Strong tea flavour',
    sensoryDetail:
      'Malty second-flush Brahmaputra leaves that give the brew its deep copper liquor and brisk structure.',
  },
  {
    key: 'fresh-ginger',
    number: '02',
    ingredient: 'Fresh ginger (Adrak)',
    hindiName: 'Adrak',
    purpose: 'Warm, spicy flavour',
    sensoryDetail:
      'Bruised heirloom rhizome releasing bright zingerone warmth right as the water comes to a boil.',
  },
  {
    key: 'green-cardamom',
    number: '03',
    ingredient: 'Green cardamom (Elaichi)',
    hindiName: 'Elaichi',
    purpose: 'Sweet aromatic fragrance',
    sensoryDetail:
      'Freshly split Idukki green pods infusing floral citrus and eucalyptus lift into the rising steam.',
  },
  {
    key: 'cinnamon',
    number: '04',
    ingredient: 'Cinnamon (Dalchini)',
    hindiName: 'Dalchini',
    purpose: 'Warm sweetness',
    sensoryDetail:
      'Delicate hand-rolled Malabar inner bark quills adding toasted wood warmth and honeyed spice.',
  },
  {
    key: 'cloves',
    number: '05',
    ingredient: 'Cloves (Laung)',
    hindiName: 'Laung',
    purpose: 'Strong spicy aroma',
    sensoryDetail:
      'Whole sun-dried flower buds anchored with deep eugenol richness to round out the spice bouquet.',
  },
  {
    key: 'black-pepper',
    number: '06',
    ingredient: 'Black pepper (Kali Mirch)',
    hindiName: 'Kali Mirch',
    purpose: 'Mild heat',
    sensoryDetail:
      'Coarsely cracked Tellicherry peppercorns delivering a subtle, lingering back-palate warmth.',
  },
  {
    key: 'milk',
    number: '07',
    ingredient: 'Milk',
    hindiName: 'Doodh',
    purpose: 'Creamy texture',
    sensoryDetail:
      'Whole dairy or rich oat milk simmered until velvety, tempering tannins and carrying fat-soluble spice oils.',
  },
  {
    key: 'water',
    number: '08',
    ingredient: 'Water',
    hindiName: 'Paani',
    purpose: 'Brewing',
    sensoryDetail:
      'Filtered soft spring water brought to a simmer first to extract bright spice aromatics before milk is added.',
  },
  {
    key: 'jaggery',
    number: '09',
    ingredient: 'Sugar or jaggery',
    hindiName: 'Gud / Shakkar',
    purpose: 'Sweetness',
    sensoryDetail:
      'Unrefined cane jaggery or raw cane sugar balancing brisk black tea tannins with caramelised depth.',
  },
];

export const BONUS_CHAI_BOTANICALS: TraditionalChaiIngredient[] = [
  {
    key: 'star-anise',
    number: '10',
    ingredient: 'Star anise (Chakra Phool)',
    hindiName: 'Chakra Phool',
    purpose: 'Licorice floral lift',
    sensoryDetail:
      'Eight-pointed sun-dried carpels cradling glossy seeds that lend velvet anethole sweetness to winter brews.',
  },
  {
    key: 'nutmeg',
    number: '11',
    ingredient: 'Nutmeg (Jaiphal)',
    hindiName: 'Jaiphal',
    purpose: 'Warm nutty depth',
    sensoryDetail:
      'Freshly grated Konkan nutmeg kernel wrapped in lacy mace, adding subtle spiced sweetness to the crema.',
  },
  {
    key: 'fennel',
    number: '12',
    ingredient: 'Fennel seeds (Saunf)',
    hindiName: 'Saunf',
    purpose: 'Cool herbal finish',
    sensoryDetail:
      'Sweet ridged pale-green seeds brightening heavy winter spices with a crisp, cooling aromatic trail.',
  },
];

export const INGREDIENTS: IngredientItem[] = [
  {
    id: 'assam-tea-leaves',
    number: '01',
    name: 'Premium Assam Tea Leaves',
    origin: 'Upper Assam Valley, India',
    botanicalName: 'Camellia sinensis var. assamica',
    role: 'Strong Tea Flavour & Copper Body',
    description:
      'Second-flush orthodox and CTC leaves harvested along the Brahmaputra basin, delivering deep amber colour and brisk, rounded tannins that hold milk and spice with clarity.',
    image: '/images/ingredients/assam_leaves.jpg',
    alt: 'Golden backlit Assam tea leaf with fine morning dew droplets',
  },
  {
    id: 'fresh-cardamom',
    number: '02',
    name: 'Fresh Cardamom (Elaichi)',
    origin: 'Idukki Hills, Kerala',
    botanicalName: 'Elettaria cardamomum',
    role: 'Sweet Aromatic Fragrance',
    description:
      'Sun-cured green pods cracked just prior to blending so volatile cineole oils stay bright, fragrant, and unmistakably sweet on the finish.',
    image: '/images/ingredients/cardamom.jpg',
    alt: 'Whole green and brown cardamom pods suspended in aromatic steam',
  },
  {
    id: 'natural-ginger',
    number: '03',
    name: 'Natural Ginger (Adrak)',
    origin: 'Meghalaya Highlands',
    botanicalName: 'Zingiber officinale',
    role: 'Warm, Spicy Flavour',
    description:
      'High-oil heirloom rhizomes slow-dried at low temperatures to preserve crisp peppery heat without metallic bitterness.',
    image: '/images/ingredients/ginger.jpg',
    alt: 'Fresh heirloom ginger root floating beside cardamom and tea leaves',
  },
  {
    id: 'cinnamon',
    number: '04',
    name: 'Cinnamon (Dalchini)',
    origin: 'Malabar Coast',
    botanicalName: 'Cinnamomum verum',
    role: 'Warm Sweetness',
    description:
      'Paper-thin inner bark quills gently toasted before coarse milling, lending a lingering sweet warmth that rounds every sip.',
    image: '/images/ingredients/cinnamon.jpg',
    alt: 'Hand-rolled cinnamon bark quills drifting with green cardamom pods',
  },
  {
    id: 'cloves',
    number: '05',
    name: 'Cloves (Laung)',
    origin: 'Kanyakumari Groves, Tamil Nadu',
    botanicalName: 'Syzygium aromaticum',
    role: 'Strong Spicy Aroma',
    description:
      'Hand-picked unopened flower buds rich in natural eugenol, dosed with restraint to anchor the aroma with warm spice depth.',
    image: '/images/ingredients/cloves_star_anise.jpg',
    alt: 'Whole cloves, star anise, and cardamom floating in warm golden light',
  },
];
