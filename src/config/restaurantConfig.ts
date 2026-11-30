export interface MenuItem {
  id: string;
  name: string;
  hindiSubtitle?: string;
  description: string;
  samplePriceInr: number;
  dietaryNote: 'Vegetarian' | 'Jain Option' | 'Signature';
  spiceLevel: 'Mild' | 'Balanced' | 'Aromatic';
}

export interface MenuCategory {
  id: string;
  label: string;
  editorialIntro: string;
  items: MenuItem[];
}

export interface GalleryMediaItem {
  id: string;
  title: string;
  caption: string;
  category: 'Architecture' | 'Kitchen Craft' | 'Cuisine' | 'Desserts';
  type: 'video' | 'image';
  src: string;
  poster?: string;
  durationLabel?: string;
  featured?: boolean;
}

export interface SocialLink {
  platform: 'Instagram' | 'Facebook' | 'YouTube';
  label: string;
  url: string | null;
}

export const restaurantConfig = {
  brand: {
    name: 'Hotel Planet',
    wordmark: 'HOTEL PLANET',
    monogram: 'HP',
    tagline: 'An Experience Beyond Dining',
    categoryLabel: 'Pure Vegetarian Indian Dining',
    logoUrl: null as string | null,
  },

  hero: {
    headline: 'An Experience Beyond Dining',
    supportingCopy:
      'Discover the richness of Indian vegetarian cuisine, crafted with passion and served with elegance.',
    primaryCta: 'Reserve a Table',
    secondaryCta: 'Explore Our Menu',
  },

  videos: {
    exteriorReveal: {
      src: '/assets/aistudio/v01_db878ddc.mp4',
      poster: '/assets/posters/v01_poster.jpg',
      frameFolder: '/assets/frames/v01',
      frameCount: 119,
      alt: 'Hotel Planet illuminated exterior architecture and evening entrance steps',
      durationSec: 7.92,
    },
    cookingArt: {
      src: '/assets/aistudio/v02_3414ec02.mp4',
      poster: '/assets/posters/v02_poster.jpg',
      frameFolder: '/assets/frames/v02',
      frameCount: 119,
      alt: 'Chef cooking Indian vegetarian curry in a hammered copper kadhai over open flame',
      durationSec: 7.92,
    },
    signaturePaneer: {
      src: '/assets/aistudio/v03_de965834.mp4',
      poster: '/assets/posters/v03_poster.jpg',
      frameFolder: '/assets/frames/v03',
      frameCount: 119,
      alt: 'Velvety Indian paneer curry finished with butter and fresh coriander in a stoneware bowl',
      durationSec: 7.92,
    },
    dessertFinale: {
      src: '/assets/aistudio/v04_28c94793.mp4',
      poster: '/assets/posters/v04_poster.jpg',
      frameFolder: '/assets/frames/v04',
      frameCount: 119,
      alt: 'Warm gulab jamun topped with silver leaf and poured saffron pistachio rabri',
      durationSec: 7.92,
    },
  },

  stills: {
    v01Poster: '/assets/posters/v01_poster.jpg',
    v01Facade: '/assets/posters/v01_facade.jpg',
    v01Entrance: '/assets/posters/v01_entrance.jpg',
    v02Poster: '/assets/posters/v02_poster.jpg',
    v02Flame: '/assets/posters/v02_flame.jpg',
    v02Garnish: '/assets/posters/v02_garnish.jpg',
    v03Poster: '/assets/posters/v03_poster.jpg',
    v03Hand: '/assets/posters/v03_hand.jpg',
    v03Steam: '/assets/posters/v03_steam.jpg',
    v04Poster: '/assets/posters/v04_poster.jpg',
    v04Pour: '/assets/posters/v04_pour.jpg',
    v04Finale: '/assets/posters/v04_finale.jpg',
  },

  threeD: {
    // Provide a hosted .glb URL here when custom 3D scans are available;
    // when null, the viewport renders our procedural hammered-copper handi & brass thali study.
    optionalGlbModelUrl: null as string | null,
    fallbackImage: '/assets/posters/v03_steam.jpg',
    fallbackAlt: 'Signature paneer curry presented in warm candlelight',
  },

  contact: {
    isConfigured: false,
    addressLine1: 'Address pending confirmation',
    addressLine2: 'Configure Hotel Planet street address in restaurantConfig.ts',
    cityStatePostal: 'India',
    phoneDisplay: 'Phone number pending configuration',
    phoneHref: null as string | null,
    whatsappNumber: null as string | null, // e.g. '9198XXXXXXXX' (digits only, with country code)
    whatsappDisplay: 'WhatsApp concierge pending configuration',
    email: null as string | null, // e.g. 'reservations@hotelplanet.example'
    openingHours: [
      { days: 'Lunch Service', hours: 'Hours pending confirmation' },
      { days: 'Dinner Service', hours: 'Hours pending confirmation' },
    ],
    googleMapsDirectionsUrl: null as string | null,
    socialLinks: [
      { platform: 'Instagram', label: 'Instagram (configure URL)', url: null },
      { platform: 'Facebook', label: 'Facebook (configure URL)', url: null },
      { platform: 'YouTube', label: 'YouTube (configure URL)', url: null },
    ] as SocialLink[],
  },

  reservation: {
    backendEndpoint: null as string | null, // Set to '/api/reservations' or external API when backend is live
    maxPartySize: 16,
    timeSlots: [
      '12:30 PM',
      '01:15 PM',
      '02:00 PM',
      '07:00 PM',
      '07:45 PM',
      '08:30 PM',
      '09:15 PM',
      '10:00 PM',
    ],
  },

  menu: {
    isDemoData: true,
    currencySymbol: '₹',
    demoNotice:
      'Sample menu showcase — dish selections and indicative prices below are configurable demo data until Hotel Planet’s official menu is published.',
    categories: [
      {
        id: 'starters',
        label: 'Starters',
        editorialIntro: 'Crisp textures, roasted aromatics, and delicate spice blends to open the palate.',
        items: [
          {
            id: 'st-1',
            name: 'Subz Galouti Kebab',
            hindiSubtitle: 'सब्ज़ गलौटी कबाब',
            description: 'Velvety minced seasonal vegetable medallions seared on copper griddle with saffron and rose petal spice.',
            samplePriceInr: 440,
            dietaryNote: 'Signature',
            spiceLevel: 'Aromatic',
          },
          {
            id: 'st-2',
            name: 'Crispy Lotus Stem Honey Chilli',
            description: 'Paper-thin lotus root crisped and tossed with toasted sesame, cracked black pepper, and ginger.',
            samplePriceInr: 410,
            dietaryNote: 'Vegetarian',
            spiceLevel: 'Balanced',
          },
          {
            id: 'st-3',
            name: 'Dahi Ke Sholey',
            description: 'Spiced hung-curd parcels folded with fresh coriander and green chilli inside crisp golden wraps.',
            samplePriceInr: 390,
            dietaryNote: 'Vegetarian',
            spiceLevel: 'Mild',
          },
        ],
      },
      {
        id: 'paneer',
        label: 'Paneer Specialties',
        editorialIntro: 'Fresh house-set cottage cheese simmered in slow-reduced heirloom gravies and copper kadhai reductions.',
        items: [
          {
            id: 'pn-1',
            name: 'Signature Butter Paneer Makhani',
            hindiSubtitle: 'पनीर मखनी',
            description: 'Soft cottage cheese cubes bathed in velvety tomato-cashew reduction, finished with cultured butter and fresh coriander.',
            samplePriceInr: 560,
            dietaryNote: 'Signature',
            spiceLevel: 'Mild',
          },
          {
            id: 'pn-2',
            name: 'Copper Kadhai Paneer',
            hindiSubtitle: 'कड़ाही पनीर',
            description: 'Tossed over high flame with crushed coriander seeds, charred bell peppers, julienned ginger, and aromatic masala.',
            samplePriceInr: 540,
            dietaryNote: 'Signature',
            spiceLevel: 'Balanced',
          },
          {
            id: 'pn-3',
            name: 'Paneer Lababdar (Jain Prep Available)',
            description: 'Rich slow-simmered gravy scented with green cardamom, nutmeg, and grated paneer ribbons.',
            samplePriceInr: 550,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Aromatic',
          },
        ],
      },
      {
        id: 'curries',
        label: 'Indian Curries',
        editorialIntro: 'Traditional slow-cooked gravies built on roasted whole spices, nuts, and heirloom reductions.',
        items: [
          {
            id: 'cr-1',
            name: 'Slow-Simmered Dal Planet',
            description: 'Whole black urad lentils simmered overnight with vine tomatoes, ginger, and finished with cream.',
            samplePriceInr: 480,
            dietaryNote: 'Signature',
            spiceLevel: 'Mild',
          },
          {
            id: 'cr-2',
            name: 'Malai Kofta Zafrani',
            description: 'Delicate paneer and dry-fruit dumplings nestled in a satin saffron-almond gravy.',
            samplePriceInr: 520,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Mild',
          },
          {
            id: 'cr-3',
            name: 'Subz Diwani Handi',
            description: 'Seasonal garden vegetables braised in a fragrant spinach, cashew, and roasted cumin reduction.',
            samplePriceInr: 490,
            dietaryNote: 'Vegetarian',
            spiceLevel: 'Balanced',
          },
        ],
      },
      {
        id: 'tandoor',
        label: 'Tandoor',
        editorialIntro: 'Charred over glowing clay-oven embers with saffron marinades and smoked ghee.',
        items: [
          {
            id: 'td-1',
            name: 'Saffron Paneer Tikka',
            description: 'Thick-cut cottage cheese marinated in hung curd, Kashmiri saffron, and yellow chilli, blistered in the clay tandoor.',
            samplePriceInr: 490,
            dietaryNote: 'Signature',
            spiceLevel: 'Balanced',
          },
          {
            id: 'td-2',
            name: 'Tandoori Bharwan Mushroom',
            description: 'Button mushrooms stuffed with spiced cheddar, herbs, and roasted cashews, charred over embers.',
            samplePriceInr: 460,
            dietaryNote: 'Vegetarian',
            spiceLevel: 'Aromatic',
          },
          {
            id: 'td-3',
            name: 'Hara Bhara Tandoori Platter',
            description: 'Spinach, green pea, and roasted almond medallions finished with chaat spice and mint chutney.',
            samplePriceInr: 450,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Mild',
          },
        ],
      },
      {
        id: 'rice',
        label: 'Rice & Biryani',
        editorialIntro: 'Aged long-grain basmati steamed under dum with saffron threads, mint, and whole spices.',
        items: [
          {
            id: 'rb-1',
            name: 'Subz Dum Biryani',
            description: 'Fragrant aged basmati layered with spiced seasonal vegetables, rose water, and crisp caramelized shallots, served with burhani raita.',
            samplePriceInr: 520,
            dietaryNote: 'Signature',
            spiceLevel: 'Aromatic',
          },
          {
            id: 'rb-2',
            name: 'Kashmiri Zafrani Pulao',
            description: 'Delicately perfumed saffron rice studded with toasted cashews, pistachios, and golden raisins.',
            samplePriceInr: 440,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Mild',
          },
          {
            id: 'rb-3',
            name: 'Jeera & Ghee Basmati',
            description: 'Fluffy steamed long-grain basmati tempered with roasted cumin seeds and clarified butter.',
            samplePriceInr: 310,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Mild',
          },
        ],
      },
      {
        id: 'breads',
        label: 'Indian Breads',
        editorialIntro: 'Hand-stretched doughs baked against blazing tandoor walls and brushed with cultured butter.',
        items: [
          {
            id: 'br-1',
            name: 'Chur Chur Lachha Paratha',
            description: 'Flaky multi-layered whole-wheat bread crushed by hand with toasted ajwain and salted butter.',
            samplePriceInr: 140,
            dietaryNote: 'Signature',
            spiceLevel: 'Mild',
          },
          {
            id: 'br-2',
            name: 'Truffle & Roasted Garlic Naan',
            description: 'Blistered leavened flatbread brushed with slow-roasted garlic butter and fresh coriander.',
            samplePriceInr: 150,
            dietaryNote: 'Vegetarian',
            spiceLevel: 'Aromatic',
          },
          {
            id: 'br-3',
            name: 'Missi Roti',
            description: 'Earthy chickpea and wheat flatbread seasoned with crushed coriander seeds and kasuri methi.',
            samplePriceInr: 120,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Balanced',
          },
        ],
      },
      {
        id: 'desserts',
        label: 'Desserts',
        editorialIntro: 'Slow-reduced milk confections, saffron threads, silver leaf, and warm syrups.',
        items: [
          {
            id: 'ds-1',
            name: 'Gulab Jamun with Saffron Rabri',
            hindiSubtitle: 'गुलाब जामुन रबड़ी',
            description: 'Warm khoya dumplings gilded with edible silver leaf, served in slow-reduced saffron-pistachio rabri.',
            samplePriceInr: 380,
            dietaryNote: 'Signature',
            spiceLevel: 'Mild',
          },
          {
            id: 'ds-2',
            name: 'Kesar Pista Rasmalai',
            description: 'Feather-light poached chhena medallions steeped in chilled cardamom-saffron milk.',
            samplePriceInr: 340,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Mild',
          },
          {
            id: 'ds-3',
            name: 'Warm Moong Dal Halwa',
            description: 'Split yellow lentil pudding slow-roasted in pure ghee with toasted almonds and green cardamom.',
            samplePriceInr: 360,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Mild',
          },
        ],
      },
      {
        id: 'beverages',
        label: 'Beverages',
        editorialIntro: 'Cooling floral infusions, artisanal chaas, and spiced Indian refreshments.',
        items: [
          {
            id: 'bv-1',
            name: 'Saffron & Rose Thandai',
            description: 'Chilled almond milk infused with Kashmiri saffron, damask rose petals, fennel, and crushed peppercorns.',
            samplePriceInr: 260,
            dietaryNote: 'Signature',
            spiceLevel: 'Aromatic',
          },
          {
            id: 'bv-2',
            name: 'Smoked Jeera Masala Chaas',
            description: 'Velvety churned buttermilk tempered with roasted cumin, mint, and black salt.',
            samplePriceInr: 190,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Balanced',
          },
          {
            id: 'bv-3',
            name: 'Cardamom Kulhad Chai',
            description: 'Single-estate Assam tea simmered with crushed green cardamom and whole milk.',
            samplePriceInr: 170,
            dietaryNote: 'Jain Option',
            spiceLevel: 'Aromatic',
          },
        ],
      },
    ] as MenuCategory[],
  },

  gallery: [
    {
      id: 'gal-v01',
      title: 'Hotel Planet Illuminated Facade',
      caption: 'Evening arrival across the illuminated stone steps and warm amber entrance canopy.',
      category: 'Architecture',
      type: 'video',
      src: '/assets/aistudio/v01_db878ddc.mp4',
      poster: '/assets/posters/v01_poster.jpg',
      durationLabel: '00:08',
      featured: true,
    },
    {
      id: 'gal-s01',
      title: 'Dusk Architectural Presence',
      caption: 'Symmetrical facade framed in dusk blue hour and warm golden marquee illumination.',
      category: 'Architecture',
      type: 'image',
      src: '/assets/posters/v01_facade.jpg',
    },
    {
      id: 'gal-s02',
      title: 'Open Lobby Threshold',
      caption: 'Looking past the glass doors into the illuminated reception sanctuary.',
      category: 'Architecture',
      type: 'image',
      src: '/assets/posters/v01_entrance.jpg',
    },
    {
      id: 'gal-v02',
      title: 'Copper Kadhai & Open Flame',
      caption: 'Spices, peppers, and paneer tossed over live fire in hammered copper cookware.',
      category: 'Kitchen Craft',
      type: 'video',
      src: '/assets/aistudio/v02_3414ec02.mp4',
      poster: '/assets/posters/v02_poster.jpg',
      durationLabel: '00:08',
    },
    {
      id: 'gal-s03',
      title: 'Tempering Over Live Flame',
      caption: 'Turmeric, Kashmiri chilli, and whole cardamom meeting clarified butter over roaring heat.',
      category: 'Kitchen Craft',
      type: 'image',
      src: '/assets/posters/v02_flame.jpg',
    },
    {
      id: 'gal-s04',
      title: 'Coriander & Ginger Finish',
      caption: 'Freshly julienned ginger and hand-picked coriander scattered across simmering curry.',
      category: 'Kitchen Craft',
      type: 'image',
      src: '/assets/posters/v02_garnish.jpg',
    },
    {
      id: 'gal-v03',
      title: 'Signature Paneer Curry Study',
      caption: 'Velvety paneer reduction topped with melting butter and fresh coriander sprigs.',
      category: 'Cuisine',
      type: 'video',
      src: '/assets/aistudio/v03_de965834.mp4',
      poster: '/assets/posters/v03_poster.jpg',
      durationLabel: '00:08',
      featured: true,
    },
    {
      id: 'gal-s05',
      title: 'Finishing Touch in Stoneware',
      caption: 'Hand-placed coriander crowning a rich stoneware bowl of paneer curry.',
      category: 'Cuisine',
      type: 'image',
      src: '/assets/posters/v03_hand.jpg',
    },
    {
      id: 'gal-s06',
      title: 'Rising Aromatics & Candlelight',
      caption: 'Gentle steam rising from velvety butter-topped paneer in warm evening light.',
      category: 'Cuisine',
      type: 'image',
      src: '/assets/posters/v03_steam.jpg',
    },
    {
      id: 'gal-v04',
      title: 'Gulab Jamun & Saffron Rabri',
      caption: 'Silver-leafed gulab jamun crowned with warm saffron-pistachio rabri.',
      category: 'Desserts',
      type: 'video',
      src: '/assets/aistudio/v04_28c94793.mp4',
      poster: '/assets/posters/v04_poster.jpg',
      durationLabel: '00:08',
    },
    {
      id: 'gal-s07',
      title: 'Ornate Ladle Rabri Pour',
      caption: 'Rich saffron-tinted rabri poured from an engraved metal ladle over silver-varq gulab jamun.',
      category: 'Desserts',
      type: 'image',
      src: '/assets/posters/v04_pour.jpg',
    },
    {
      id: 'gal-s08',
      title: 'Pistachio & Saffron Finale',
      caption: 'Glistening syruped gulab jamun garnished with pistachio slivers and saffron strands.',
      category: 'Desserts',
      type: 'image',
      src: '/assets/posters/v04_finale.jpg',
    },
  ] as GalleryMediaItem[],
} as const;
