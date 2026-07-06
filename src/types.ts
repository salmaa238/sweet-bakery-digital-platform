/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface LocalizedText {
  ar: string;
  en: string;
}

export type ProductCategory = 'bread_pastries' | 'cakes' | 'drinks' | 'cookies';

export interface Product {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  price: number; // in EGP
  category: ProductCategory;
  image: string;
  inStock: boolean;
  popular?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';

export type PaymentMethod = 'Cash on Delivery' | 'Visa / Mastercard' | 'Vodafone Cash' | 'InstaPay';

export interface Order {
  id: string;
  userEmail: string;
  name: string;
  phone: string;
  address: string;
  city: string;
  items: {
    productId: string;
    name: LocalizedText;
    price: number;
    quantity: number;
  }[];
  totalPrice: number;
  paymentMethod: PaymentMethod;
  paymentDetails?: string; // transaction ID for Vodafone cash / InstaPay
  status: OrderStatus;
  notes?: string;
  createdAt: string;
}

export type ReservationStatus = 'Pending' | 'Confirmed' | 'Cancelled';

export interface Reservation {
  id: string;
  userEmail: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  status: ReservationStatus;
  notes?: string;
  createdAt: string;
}

export type CustomOrderStatus = 'Pending' | 'Reviewed' | 'Approved' | 'Completed' | 'Rejected';

export interface CustomOrder {
  id: string;
  userEmail: string;
  name: string;
  phone: string;
  cakeType: string; // e.g., Birthday, Wedding, Graduation, Baby Shower
  size: string; // e.g., 1 Tier, 2 Tiers, 3 Tiers, Custom Shape
  flavor: string; // e.g., Chocolate fudge, Vanilla berry, Red velvet, Lotus
  textOnCake?: string;
  deliveryDate: string;
  description: string;
  estimatedPrice?: number;
  status: CustomOrderStatus;
  notes?: string;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  isAdmin: boolean;
}
