export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number; // in LKR minor units if you like
  currency: string; // "LKR"
  description?: string;
  images: string[];
  stock: number;
  active: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Customer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  addresses?: Array<{ line1: string; city?: string; country?: string }>;
  createdAt: number;
  updatedAt: number;
}

export type OrderStatus =
  | "pending"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled";

export interface OrderItem {
  productId: string;
  variantId?: string;
  qty: number;
  price: number; // unit price captured at order time
}

export interface Order {
  id: string;
  customerId: string;
  items: OrderItem[];
  subtotal: number;
  shipping?: number;
  discount?: number;
  total: number;
  currency: string; // "LKR"
  status: OrderStatus;
  createdAt: number;
  updatedAt: number;
}
