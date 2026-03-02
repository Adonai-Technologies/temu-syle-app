export interface Product {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  rating: number;
  reviews: number;
  views: number;
  likes: number;
  seller: string;
  sellerVerified: boolean;
  sellerPremium: boolean;
  sellerRating: number;
  sellerReviews: number;
  sellerAvatar: string;
  condition: 'New' | 'Used' | 'Refurbished';
  negotiable: boolean;
  location: string;
  category: string;
  description: string;
  images: string[];
  isFlashSale?: boolean;
  isGroupBuy?: boolean;
  groupPrice?: number;
  stock?: number;
  deliveryOptions: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  product: Product;
  quantity: number;
  total: number;
  date: string;
  trackingNumber?: string;
}

export interface Message {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerAvatar: string;
  verified: boolean;
  lastMessage: string;
  timestamp: string;
  unread: number;
  productImage: string;
  productTitle: string;
}

export const categories = [
  { id: 'electronics', name: 'Electronics', emoji: '📱' },
  { id: 'fashion', name: 'Fashion', emoji: '👗' },
  { id: 'home', name: 'Home', emoji: '🏠' },
  { id: 'beauty', name: 'Beauty', emoji: '💄' },
  { id: 'sports', name: 'Sports', emoji: '⚽' },
  { id: 'auto', name: 'Auto', emoji: '🚗' },
  { id: 'food', name: 'Food', emoji: '🍲' },
  { id: 'services', name: 'Services', emoji: '🔧' },
];

export const ghanaRegions = [
  'Greater Accra', 'Ashanti', 'Western', 'Eastern', 'Central',
  'Northern', 'Volta', 'Bono', 'Bono East', 'Ahafo',
  'Western North', 'Oti', 'North East', 'Savannah', 'Upper East', 'Upper West'
];

const productImages = [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400',
  'https://images.unsplash.com/photo-1560343090-f0409e92791a?w=400',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  'https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=400',
  'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400',
  'https://images.unsplash.com/photo-1608236415053-3691791bbffe?w=400',
];

export const products: Product[] = [
  {
    id: '1', title: 'Samsung Galaxy A54 - 128GB', price: 4500, originalPrice: 5200,
    discount: 13, image: productImages[0], rating: 4.8, reviews: 324, views: 1234, likes: 89,
    seller: 'Kwabena Mensah', sellerVerified: true, sellerPremium: true, sellerRating: 4.9,
    sellerReviews: 1245, sellerAvatar: '', condition: 'New', negotiable: true,
    location: 'Osu, Accra', category: 'electronics',
    description: 'Brand new Samsung Galaxy A54 with 128GB storage. Comes with original charger, earphones and box. 1 year warranty included.',
    images: productImages.slice(0, 3), isFlashSale: true, stock: 2,
    deliveryOptions: ['Meet-up', 'Delivery'],
  },
  {
    id: '2', title: 'Original Kente Cloth - Handwoven', price: 850, originalPrice: 1200,
    discount: 29, image: productImages[1], rating: 4.9, reviews: 156, views: 876, likes: 234,
    seller: 'Akosua Adomah', sellerVerified: true, sellerPremium: false, sellerRating: 4.7,
    sellerReviews: 432, sellerAvatar: '', condition: 'New', negotiable: true,
    location: 'Kumasi', category: 'fashion',
    description: 'Authentic handwoven Kente cloth from Bonwire. Perfect for special occasions.',
    images: productImages.slice(1, 4), isGroupBuy: true, groupPrice: 700,
    deliveryOptions: ['Delivery'],
  },
  {
    id: '3', title: 'Nike Air Max 270 - Size 42', price: 380, originalPrice: 550,
    discount: 31, image: productImages[4], rating: 4.6, reviews: 89, views: 2341, likes: 167,
    seller: 'Kofi Asante', sellerVerified: true, sellerPremium: true, sellerRating: 4.8,
    sellerReviews: 876, sellerAvatar: '', condition: 'New', negotiable: false,
    location: 'East Legon, Accra', category: 'fashion',
    description: 'Brand new Nike Air Max 270. Original with receipt. Size EU 42.',
    images: productImages.slice(4, 7), isFlashSale: true, stock: 5,
    deliveryOptions: ['Meet-up', 'Delivery'],
  },
  {
    id: '4', title: 'Blender + Food Processor Set', price: 290, originalPrice: 450,
    discount: 36, image: productImages[5], rating: 4.5, reviews: 67, views: 543, likes: 45,
    seller: 'Ama Serwaa', sellerVerified: false, sellerPremium: false, sellerRating: 4.3,
    sellerReviews: 34, sellerAvatar: '', condition: 'New', negotiable: true,
    location: 'Tema', category: 'home',
    description: 'Complete blender and food processor set. Perfect for fufu and other Ghanaian dishes.',
    images: productImages.slice(5, 8),
    deliveryOptions: ['Meet-up', 'Delivery', 'Cash on Delivery'],
  },
  {
    id: '5', title: 'African Print Dress - Medium', price: 180, originalPrice: 250,
    discount: 28, image: productImages[3], rating: 4.7, reviews: 201, views: 1890, likes: 312,
    seller: 'Efua Mensah', sellerVerified: true, sellerPremium: true, sellerRating: 4.9,
    sellerReviews: 2100, sellerAvatar: '', condition: 'New', negotiable: false,
    location: 'Osu, Accra', category: 'fashion',
    description: 'Beautiful African print dress. Made with quality Ankara fabric. Perfect fit.',
    images: productImages.slice(2, 5), isGroupBuy: true, groupPrice: 150,
    deliveryOptions: ['Delivery'],
  },
  {
    id: '6', title: 'Wireless Earbuds Pro', price: 120, originalPrice: 200,
    discount: 40, image: productImages[7], rating: 4.4, reviews: 432, views: 3456, likes: 567,
    seller: 'Yaw Boateng', sellerVerified: true, sellerPremium: false, sellerRating: 4.6,
    sellerReviews: 567, sellerAvatar: '', condition: 'New', negotiable: true,
    location: 'Madina, Accra', category: 'electronics',
    description: 'High quality wireless earbuds with noise cancellation. 24hr battery life.',
    images: productImages.slice(6, 8).concat(productImages.slice(0, 1)), isFlashSale: true, stock: 8,
    deliveryOptions: ['Meet-up', 'Delivery'],
  },
  {
    id: '7', title: 'Leather Office Chair', price: 950, originalPrice: 1400,
    discount: 32, image: productImages[2], rating: 4.3, reviews: 45, views: 234, likes: 23,
    seller: 'Adjoa Poku', sellerVerified: true, sellerPremium: false, sellerRating: 4.5,
    sellerReviews: 123, sellerAvatar: '', condition: 'Used', negotiable: true,
    location: 'Spintex, Accra', category: 'home',
    description: 'Comfortable leather office chair. Used for 6 months. Still in great condition.',
    images: productImages.slice(1, 4),
    deliveryOptions: ['Meet-up'],
  },
  {
    id: '8', title: 'iPhone 14 Pro Case - Clear', price: 45, originalPrice: 80,
    discount: 44, image: productImages[6], rating: 4.2, reviews: 789, views: 5678, likes: 890,
    seller: 'Kwame Owusu', sellerVerified: false, sellerPremium: false, sellerRating: 4.1,
    sellerReviews: 89, sellerAvatar: '', condition: 'New', negotiable: false,
    location: 'Circle, Accra', category: 'electronics',
    description: 'Crystal clear case for iPhone 14 Pro. Shockproof with raised edges.',
    images: productImages.slice(5, 8),
    deliveryOptions: ['Meet-up', 'Delivery', 'Cash on Delivery'],
  },
];

export const orders: Order[] = [
  {
    id: '1', orderNumber: 'MAB-2024-001', status: 'Delivered',
    product: products[0], quantity: 1, total: 4500, date: '2024-01-15', trackingNumber: 'GH123456789',
  },
  {
    id: '2', orderNumber: 'MAB-2024-002', status: 'Shipped',
    product: products[2], quantity: 2, total: 760, date: '2024-01-18', trackingNumber: 'GH987654321',
  },
  {
    id: '3', orderNumber: 'MAB-2024-003', status: 'Processing',
    product: products[5], quantity: 1, total: 120, date: '2024-01-20',
  },
];

export const messages: Message[] = [
  {
    id: '1', sellerId: '1', sellerName: 'Kwabena Mensah', sellerAvatar: '',
    verified: true, lastMessage: 'Yes, the phone is still available!',
    timestamp: '2 min ago', unread: 2,
    productImage: productImages[0], productTitle: 'Samsung Galaxy A54',
  },
  {
    id: '2', sellerId: '2', sellerName: 'Akosua Adomah', sellerAvatar: '',
    verified: true, lastMessage: 'I can do ₵800 for the Kente',
    timestamp: '1 hr ago', unread: 0,
    productImage: productImages[1], productTitle: 'Kente Cloth',
  },
  {
    id: '3', sellerId: '3', sellerName: 'Kofi Asante', sellerAvatar: '',
    verified: false, lastMessage: 'Delivery is free within Accra',
    timestamp: 'Yesterday', unread: 1,
    productImage: productImages[4], productTitle: 'Nike Air Max 270',
  },
];
