export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  isSpecial?: boolean;
  calories?: number;
  allergens?: string[];
}

export interface CustomMealSelection {
  main: string;
  protein: string;
  vegetable: string;
  extras: string[];
  drink: string;
  quantity: number;
}

export interface Chef {
  id: string;
  name: string;
  position: string;
  experience: number;
  specialty: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  review: string;
  image: string;
  role?: string;
}

export interface GalleryItem {
  id: string;
  category: 'food' | 'drinks' | 'interior' | 'outdoor' | 'kitchen' | 'events' | 'customers';
  title: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author: string;
}

export interface CartItem {
  id: string; // Unique cart ID (important to distinguish identical items vs unique custom meals)
  menuItem?: MenuItem;
  customMeal?: {
    main: { name: string; price: number };
    protein: { name: string; price: number };
    vegetable: { name: string; price: number };
    extras: { name: string; price: number }[];
    drink: { name: string; price: number };
    totalPrice: number;
  };
  quantity: number;
}

export interface ReservationData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequests: string;
}

export type ReservationStatus = 'pending' | 'confirmed' | 'completed';

export interface ReservationRecord extends ReservationData {
  id: string;
  status: ReservationStatus;
  createdAt: string;
}

export interface OrderData {
  customerName: string;
  email: string;
  phone: string;
  deliveryType: 'delivery' | 'pickup';
  deliveryAddress: string;
  items: { name: string; quantity: number; price: number }[];
  specialInstructions: string;
}

export type OrderStatus = 'new' | 'preparing' | 'ready' | 'delivered';

export interface OrderRecord extends OrderData {
  id: string;
  status: OrderStatus;
  createdAt: string;
}

export interface AdminStats {
  totalReservations: number;
  todayReservations: number;
  totalOrders: number;
  pendingOrders: number;
  completedOrders: number;
}
