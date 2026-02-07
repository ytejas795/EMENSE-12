export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  images: string[];
  video?: string;
  stock: number;
  sku: string;
  metalType: string;
  tags: string[];
  gender: "Male" | "Female" | "Couples" | "Unisex";
  status: "active" | "draft";
  isNew?: boolean;
  isBestseller?: boolean;
  createdAt: string;
}

export interface Order {
  orderId: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  trackingId?: string;
  courierName?: string;
  timeline: OrderTimelineEvent[];
  shippingDetails: ShippingDetails;
  createdAt: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  quantity: number;
  price: number;
}

export type OrderStatus =
  | "placed"
  | "confirmed"
  | "packed"
  | "shipped"
  | "out_for_delivery"
  | "delivered";

export interface OrderTimelineEvent {
  status: OrderStatus;
  date: string;
  description?: string;
}

export interface ShippingDetails {
  name: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: "admin" | "super_admin";
}
