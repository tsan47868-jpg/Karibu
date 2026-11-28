export * from "@karibu/shared";
export { places, emoji, getPlace, getDoctors, getServices, getRooms, doctors, services, rooms } from "@karibu/shared";

import type { Booking } from "@karibu/shared";

const BOOKINGS_KEY = "karibu_bookings";
const SAVED_KEY = "karibu_saved";
const FOLLOWING_KEY = "karibu_following";
const STARTED_KEY = "karibu_started";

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
export function loadFollowing(): string[] {
  if (typeof window === "undefined") return [];
  try { return JSON.parse(localStorage.getItem(FOLLOWING_KEY) || "[]") as string[]; } catch { return []; }
}
export function getFollowingSnapshot(): string {
  return JSON.stringify(loadFollowing());
}
export function subscribeToFollowing(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === FOLLOWING_KEY || event.key === null) onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener("karibu:following-updated", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("karibu:following-updated", onStoreChange);
  };
}
export function saveFollowing(ids: string[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(FOLLOWING_KEY, JSON.stringify(ids));
  window.dispatchEvent(new Event("karibu:following-updated"));
}
export function loadStarted(): boolean {
  if (typeof window === "undefined") return false;
  try { return sessionStorage.getItem(STARTED_KEY) === "1"; } catch { return false; }
}
export function saveStarted() {
  if (typeof window === "undefined") return;
  try { sessionStorage.setItem(STARTED_KEY, "1"); } catch { return; }
}