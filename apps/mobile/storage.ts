import type { Booking } from "@karibu/shared";

let bookings: Booking[] = [];
let saved: string[] = [];
let following: string[] = [];

export function loadBookings(): Booking[] { return [...bookings]; }
export function saveBookings(b: Booking[]) { bookings = [...b]; }
export function loadSaved(): string[] { return [...saved]; }
export function saveSaved(ids: string[]) { saved = [...ids]; }
export function loadFollowing(): string[] { return [...following]; }
export function saveFollowing(ids: string[]) { following = [...ids]; }