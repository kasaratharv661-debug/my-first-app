import type { CategoryTile, CustomerReview, Product } from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_editorial_1798484004254.jpg';
export const BRIDAL_BANNER_IMAGE = '/src/assets/images/promo_bridal_edit_1798484007830.jpg';
export const FREE_SHIPPING_THRESHOLD = 2999;
export const STANDARD_SHIPPING_FEE = 149;

export const BOUTIQUE_INFO = {
  brand: 'VASTRA MAHAL',
  tagline: 'Elegance in Every Thread.',
  city: 'Balaghat, Madhya Pradesh',
  address: 'Main Road, Near Hanuman Chowk, Balaghat, MP 481001',
  hours: 'Mon – Sun · 10:30 AM to 8:30 PM',
  phoneDisplay: '+91 76322 40180',
  email: 'atelier@vastramahal.in',
};

export const CATEGORIES: CategoryTile[] = [
  {
    id: 'Sarees',
    title: 'Sarees',
    subtitle: 'Banarasi, Kanjivaram & Chanderi',
    image: '/src/assets/images/cat_sarees_1798484004553.jpg',
    alt: 'Handwoven royal burgundy and gold Banarasi silk saree draped in warm light',
  },
  {
    id: 'Women',
    title: "Women's Wear",
    subtitle: 'Lehengas, Anarkalis & Kurtas',
    image: '/src/assets/images/cat_women_1798484004788.jpg',
    alt: 'Woman in soft ivory and champagne gold embroidered silk Anarkali kurta set',
  },
  {
    id: 'Men',
    title: "Men's Wear",
    subtitle: 'Sherwanis, Bandhgalas & Kurtas',
    image: '/src/assets/images/cat_men_1798484004863.jpg',
    alt: 'Man in tailored deep charcoal silk Bandhgala jacket with antique gold collar embroidery',
  },
  {
    id: 'Kids',
    title: "Kids' Wear",
    subtitle: 'Festive Kurtas & Ethnic Sets',
    image: '/src/assets/images/cat_kids_1798484006200.jpg',
    alt: 'Indian children dressed in festive ivory kurta and royal burgundy lehenga choli',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'vm-1',
    name: 'Royal Burgundy Katan Banarasi Saree',
    category: 'Sarees',
    fabric: 'Pure Katan Silk',
    price: 14999,
    mrp: 17650,
    discountLabel: '15% off',
    color: 'Royal Burgundy',
    sizes: ['Free Size (5.5m + Blouse)'],
    image: '/src/assets/images/cat_sarees_1798484004553.jpg',
    imagePosition: 'object-top',
    isBestSeller: true,
    isBridalEdit: true,
    description:
      'Handwoven Katan silk Banarasi saree featuring intricate antique gold zari jaal motifs and a regal woven pallu crafted for heirloom weddings.',
    craftNote: 'Includes 0.8m unstitched burgundy silk blouse piece. Dry clean only.',
  },
  {
    id: 'vm-2',
    name: 'Champagne Gold Chanderi Kurta Set',
    category: 'Women',
    fabric: 'Chanderi Silk',
    price: 6499,
    mrp: 7800,
    discountLabel: '17% off',
    color: 'Champagne Gold',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/src/assets/images/cat_women_1798484004788.jpg',
    imagePosition: 'object-top',
    isBestSeller: true,
    description:
      'Luminous Chanderi silk straight kurta paired with tailored trousers and a sheer zari-bordered organza dupatta woven in Madhya Pradesh.',
    craftNote: 'Breathable cotton-mul lining for all-day festive comfort.',
  },
  {
    id: 'vm-3',
    name: 'Charcoal & Gold Bandhgala Sherwani',
    category: 'Men',
    fabric: 'Raw Silk',
    price: 12800,
    mrp: 15000,
    discountLabel: '15% off',
    color: 'Deep Charcoal',
    sizes: ['38', '40', '42', '44'],
    image: '/src/assets/images/cat_men_1798484004863.jpg',
    imagePosition: 'object-top',
    isBestSeller: false,
    isBridalEdit: true,
    description:
      'Tailored raw silk Bandhgala jacket featuring subtle antique gold collar embroidery, structured shoulders, and a soft ivory trouser.',
    craftNote: 'Complimentary sleeve and waist alteration at our Balaghat boutique.',
  },
  {
    id: 'vm-4',
    name: 'Zardozi Heritage Bridal Lehenga',
    category: 'Women',
    fabric: 'Velvet & Katan Silk',
    price: 28500,
    mrp: 34000,
    discountLabel: '16% off',
    color: 'Royal Burgundy',
    sizes: ['S', 'M', 'L', 'Custom'],
    image: '/src/assets/images/promo_bridal_edit_1798484007830.jpg',
    imagePosition: 'object-center',
    isBestSeller: true,
    isBridalEdit: true,
    description:
      'Opulent burgundy velvet and silk bridal ensemble adorned with antique gold zardozi border work and a scalloped hand-finished dupatta.',
    craftNote: 'Made-to-measure customization available via private boutique viewing.',
  },
  {
    id: 'vm-5',
    name: 'Kanjivaram Temple Border Saree',
    category: 'Sarees',
    fabric: 'Mulberry Silk',
    price: 16200,
    mrp: 18500,
    discountLabel: '12% off',
    color: 'Burgundy & Gold',
    sizes: ['Free Size (5.5m + Blouse)'],
    image: '/src/assets/images/hero_editorial_1798484004254.jpg',
    imagePosition: 'object-center',
    isBestSeller: false,
    isBridalEdit: true,
    description:
      'Classic Kanjivaram weave highlighted by temple-inspired gold zari borders, jewel-toned silk lustre, and a richly patterned pallu.',
    craftNote: 'Silk Mark verified weave inspected by hand before dispatch.',
  },
  {
    id: 'vm-6',
    name: 'Ivory Embroidered Anarkali Gown',
    category: 'Women',
    fabric: 'Silk Organza',
    price: 9499,
    mrp: 11200,
    discountLabel: '15% off',
    color: 'Soft Ivory',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: '/src/assets/images/cat_women_1798484004788.jpg',
    imagePosition: 'object-center',
    isBestSeller: false,
    description:
      'Floor-grazing ivory Anarkali with delicate champagne gold threadwork and sweeping organza drape designed for sangeet evenings.',
    craftNote: 'Finished with concealed side zipper and hand-tacked zari edging.',
  },
  {
    id: 'vm-7',
    name: 'Jodhpuri Charcoal Festive Jacket',
    category: 'Men',
    fabric: 'Matka Silk',
    price: 8999,
    mrp: 10500,
    discountLabel: '14% off',
    color: 'Charcoal',
    sizes: ['38', '40', '42', '44'],
    image: '/src/assets/images/cat_men_1798484004863.jpg',
    imagePosition: 'object-center',
    isBestSeller: true,
    description:
      'Structured Jodhpuri silhouette crafted from textured matka silk with refined metallic buttons for receptions and evening celebrations.',
    craftNote: 'Breathable satin lining for effortless drape across seasons.',
  },
  {
    id: 'vm-8',
    name: 'Little Maharani & Prince Festive Set',
    category: 'Kids',
    fabric: 'Soft Cotton Silk',
    price: 3499,
    mrp: 4200,
    discountLabel: '17% off',
    color: 'Ivory & Burgundy',
    sizes: ['2-3Y', '4-5Y', '6-7Y', '8-9Y'],
    image: '/src/assets/images/cat_kids_1798484006200.jpg',
    imagePosition: 'object-top',
    isBestSeller: false,
    description:
      'Breathable cotton-silk festive ethnic wear featuring soft inner linings designed so children move comfortably through weddings.',
    craftNote: 'Gentle hypoallergenic cotton backing along every embroidered seam.',
  },
];

export const INITIAL_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    author: 'Ananya Deshmukh',
    location: 'Balaghat, MP',
    garment: 'Royal Burgundy Katan Banarasi Saree',
    rating: 5,
    quote:
      'I visited the boutique for my sister’s wedding drape and fell in love with the depth of the zari weave. It arrived neatly pressed with a handwritten care note.',
    date: 'October 2026',
  },
  {
    id: 'rev-2',
    author: 'Priya & Rohan Verma',
    location: 'Jabalpur, MP',
    garment: 'Zardozi Heritage Bridal Lehenga & Bandhgala',
    rating: 5,
    quote:
      'Coordinating both our reception outfits felt effortless. The Balaghat team arranged alterations quickly and checked in until delivery reached our doorstep.',
    date: 'September 2026',
  },
  {
    id: 'rev-3',
    author: 'Meera Kulkarni',
    location: 'Nagpur, MH',
    garment: 'Little Maharani & Prince Festive Set',
    rating: 5,
    quote:
      'So rare to find kids’ festive silk with genuinely soft cotton lining inside. Both children wore their outfits comfortably through a full Diwali evening.',
    date: 'November 2026',
  },
];

export const INITIAL_CART = [
  { productId: 'vm-1', size: 'Free Size (5.5m + Blouse)', qty: 1 },
  { productId: 'vm-2', size: 'M', qty: 1 },
];

export const INITIAL_WISHLIST = ['vm-1'];

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
