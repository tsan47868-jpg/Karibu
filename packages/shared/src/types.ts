// Shared domain types for Karibu (web + mobile)

export type Category = "hotel" | "clinic" | "hospital";

export type Place = {
  id: string;
  name: string;
  category: Category;
  address: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  openNow: boolean;
  verified: boolean;
  followers: number;
  imageUrl?: string;
};

export type MenuItem = {
  id: string;
  placeId: string;
  section: string;
  name: string;
  description: string;
  priceKes: number;
  imageUrl: string;
};

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type Booking = {
  id: string;
  placeId: string;
  placeName: string;
  category: Category;
  status: BookingStatus;
  startDate: string; // ISO date
  endDate?: string;
  amountKes: number;
  reference: string;
};

export type UserRole = "customer" | "provider" | "admin";

export type User = {
  id: string;
  name: string;
  phone: string;
  role: UserRole;
};
