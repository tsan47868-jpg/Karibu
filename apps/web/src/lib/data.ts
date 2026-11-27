export * from "@karibu/shared";
export { places, emoji, getPlace, getDoctors, getServices, getRooms, doctors, services, rooms } from "@karibu/shared";

import type { Booking } from "@karibu/shared";

const BOOKINGS_KEY = "karibu_bookings";
const SAVED_KEY = "karibu_saved";

export function makeRef(): string {
  return "KRB-" + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export function loadBookings(): Booking[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]") as Booking[]; } catch { return []; }
}
export function saveBookings(b: Booking[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(b));
}
export function loadSaved(): string[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(SAVED_KEY) || "[]") as string[]; } catch { return []; }
}
export function saveSaved(ids: string[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}