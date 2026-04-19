/**
 * AgriMart Shared Constants
 * 
 * Common constants shared between backend and mobile
 */

// ============================================
// API Status Codes
// ============================================

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_ERROR: 500,
} as const;

// ============================================
// User Roles
// ============================================

export const USER_ROLES = {
  BUYER: 'buyer',
  FARMER: 'farmer',
  EXPERT: 'expert',
  ADMIN: 'admin',
} as const;

// ============================================
// Product Units
// ============================================

export const PRODUCT_UNITS = [
  'kg',
  'gram',
  'ikat',
  'buah',
  'liter',
  'karung',
  'box',
  'lusin',
] as const;

// ============================================
// Order Status Flow
// ============================================

export const ORDER_STATUS = {
  PENDING: 'pending',
  PAID: 'paid',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

// ============================================
// Auction Status
// ============================================

export const AUCTION_STATUS = {
  UPCOMING: 'upcoming',
  ACTIVE: 'active',
  ENDED: 'ended',
  CANCELLED: 'cancelled',
} as const;

// ============================================
// Pagination Defaults
// ============================================

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;

// ============================================
// App Info
// ============================================

export const APP_INFO = {
  NAME: 'AgriMart',
  VERSION: '1.0.0',
  DESCRIPTION: 'Marketplace pertanian digital Indonesia',
} as const;
