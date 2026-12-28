export type ProductCategory = 'Sarees' | 'Women' | 'Men' | 'Kids';

export type FilterCategory = 'All' | ProductCategory | 'Saved';

export type PriceFilter = 'all' | 'under5000' | '5000to15000' | 'above15000';

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type PaymentMethod = 'cod' | 'upi';

export type PolicyTopic = 'shipping' | 'privacy';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  fabric: string;
  price: number;
  mrp: number;
  discountLabel: string;
  color: string;
  sizes: string[];
  image: string;
  imagePosition?: string;
  isBestSeller: boolean;
  isBridalEdit?: boolean;
  description: string;
  craftNote: string;
}

export interface CategoryTile {
  id: ProductCategory;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export interface CartItem {
  productId: string;
  size: string;
  qty: number;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  address: string;
  pinCode: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: string;
  items: {
    productId: string;
    name: string;
    size: string;
    qty: number;
    unitPrice: number;
  }[];
}

export interface PatronProfile {
  name: string;
  email: string;
  phone?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  garment: string;
  rating: number;
  quote: string;
  date: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  recommendedProductIds?: string[];
}
