import type { Place, Category } from "./types";

export const places: Place[] = [
  { id: "1", name: "Kakuma Gardens Hotel", category: "hotel", address: "Kakuma Town", distanceKm: 1.2, rating: 4.6, reviewCount: 128, openNow: true, verified: true },
  { id: "2", name: "Hope Clinic", category: "clinic", address: "Kakuma Mission", distanceKm: 2.4, rating: 4.8, reviewCount: 94, openNow: true, verified: true },
  { id: "3", name: "Kakuma District Hospital", category: "hospital", address: "Kakuma", distanceKm: 3.1, rating: 4.3, reviewCount: 210, openNow: true, verified: true },
  { id: "4", name: "Sunrise Inn", category: "hotel", address: "Kakuma 3", distanceKm: 0.8, rating: 4.2, reviewCount: 56, openNow: false, verified: true },
  { id: "5", name: "Amani Clinic", category: "clinic", address: "Kakuma 1", distanceKm: 1.8, rating: 4.5, reviewCount: 67, openNow: true, verified: true },
  { id: "6", name: "Rafiki Hospital", category: "hospital", address: "Kakuma 2", distanceKm: 4.2, rating: 4.1, reviewCount: 150, openNow: true, verified: true },
];

export const emoji: Record<string, string> = { hotel: "🏨", clinic: "🏥", hospital: "🏥" };

export type Doctor = { id: string; name: string; specialty: string; placeId: string };
export const doctors: Doctor[] = [
  { id: "d1", name: "Dr. Amina Hassan", specialty: "General Practice", placeId: "2" },
  { id: "d2", name: "Dr. John Ochieng", specialty: "Pediatrics", placeId: "2" },
  { id: "d3", name: "Dr. Fatuma Ali", specialty: "Maternal Health", placeId: "5" },
];

export type Service = { id: string; name: string; priceKes: number; placeId: string };
export const services: Service[] = [
  { id: "s1", name: "General Consultation", priceKes: 500, placeId: "2" },
  { id: "s2", name: "Child Wellness Check", priceKes: 700, placeId: "2" },
  { id: "s3", name: "Antenatal Visit", priceKes: 900, placeId: "5" },
];

export type Room = { id: string; name: string; priceKes: number; placeId: string };
export const rooms: Room[] = [
  { id: "r1", name: "Standard Single", priceKes: 1500, placeId: "1" },
  { id: "r2", name: "Double Room", priceKes: 2500, placeId: "1" },
  { id: "r3", name: "Budget Room", priceKes: 900, placeId: "4" },
];

export function getPlace(id: string) { return places.find((p) => p.id === id); }
export function getDoctors(placeId: string) { return doctors.filter((d) => d.placeId === placeId); }
export function getServices(placeId: string) { return services.filter((s) => s.placeId === placeId); }
export function getRooms(placeId: string) { return rooms.filter((r) => r.placeId === placeId); }