/**
 * AgriMart Shared Types
 * 
 * Common types and interfaces shared between backend and mobile
 */

// ============================================
// User Types
// ============================================

export type UserRole = 'buyer' | 'farmer' | 'expert' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// Product Types
// ============================================

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  unit: string;
  images: string[];
  categoryId: string;
  farmerId: string;
  rating: number;
  soldCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
  description?: string;
}

// ============================================
// Auction Types
// ============================================

export type AuctionStatus = 'upcoming' | 'active' | 'ended' | 'cancelled';

export interface Auction {
  id: string;
  productId: string;
  title: string;
  description: string;
  startingPrice: number;
  currentPrice: number;
  minBidIncrement: number;
  status: AuctionStatus;
  startTime: string;
  endTime: string;
  winnerId?: string;
  createdAt: string;
}

export interface Bid {
  id: string;
  auctionId: string;
  bidderId: string;
  amount: number;
  createdAt: string;
}

// ============================================
// Order Types
// ============================================

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Order {
  id: string;
  buyerId: string;
  farmerId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  subtotal: number;
}

// ============================================
// Notification Types
// ============================================

export type NotificationType = 'order' | 'auction' | 'consult' | 'promo' | 'system';

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: NotificationType;
  data?: Record<string, string>;
  read: boolean;
  createdAt: string;
}
