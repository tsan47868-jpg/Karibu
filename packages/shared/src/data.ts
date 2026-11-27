import type { Place, Category, MenuItem } from "./types";

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=75`;

export const places: Place[] = [
  { id: "1", name: "Kakuma Gardens Hotel", category: "hotel", address: "Kakuma Town", distanceKm: 1.2, rating: 4.6, reviewCount: 128, openNow: true, verified: true, followers: 248 },
  { id: "2", name: "Hope Clinic", category: "clinic", address: "Kakuma Mission", distanceKm: 2.4, rating: 4.8, reviewCount: 94, openNow: true, verified: true, followers: 186 },
  { id: "3", name: "Kakuma District Hospital", category: "hospital", address: "Kakuma", distanceKm: 3.1, rating: 4.3, reviewCount: 210, openNow: true, verified: true, followers: 412 },
  { id: "4", name: "Sunrise Inn", category: "hotel", address: "Kakuma 3", distanceKm: 0.8, rating: 4.2, reviewCount: 56, openNow: false, verified: true, followers: 94 },
  { id: "5", name: "Amani Clinic", category: "clinic", address: "Kakuma 1", distanceKm: 1.8, rating: 4.5, reviewCount: 67, openNow: true, verified: true, followers: 127 },
  { id: "6", name: "Rafiki Hospital", category: "hospital", address: "Kakuma 2", distanceKm: 4.2, rating: 4.1, reviewCount: 150, openNow: true, verified: true, followers: 305 },
];

export const emoji: Record<string, string> = { hotel: "🏨", clinic: "🏥", hospital: "🏥" };

export type Doctor = { id: string; name: string; specialty: string; placeId: string };
export const doctors: Doctor[] = [
  { id: "d1", name: "Dr. Amina Hassan", specialty: "General Practice", placeId: "2" },
  { id: "d2", name: "Dr. John Ochieng", specialty: "Pediatrics", placeId: "2" },
  { id: "d3", name: "Dr. Fatuma Ali", specialty: "Maternal Health", placeId: "5" },
];

export type Service = { id: string; name: string; priceKes: number; placeId: string; imageUrl: string };
export const services: Service[] = [
  { id: "s1", name: "General Consultation", priceKes: 500, placeId: "2", imageUrl: photo("photo-1559839734-2b71ea197ec2") },
  { id: "s2", name: "Child Wellness Check", priceKes: 700, placeId: "2", imageUrl: photo("photo-1584515933487-779824d29309") },
  { id: "s3", name: "Antenatal Visit", priceKes: 900, placeId: "5", imageUrl: photo("photo-1576091160399-112ba8d25d1d") },
];

export type Room = { id: string; name: string; priceKes: number; placeId: string; imageUrl: string };
export const rooms: Room[] = [
  { id: "r1", name: "Standard Single", priceKes: 1500, placeId: "1", imageUrl: photo("photo-1611892440504-42a792e24d32") },
  { id: "r2", name: "Double Room", priceKes: 2500, placeId: "1", imageUrl: photo("photo-1566665797739-1674de7a421a") },
  { id: "r3", name: "Budget Room", priceKes: 900, placeId: "4", imageUrl: photo("photo-1590490360182-c33d57733427") },
];

export const menuItems: MenuItem[] = [
  // Kakuma Gardens Hotel
  { id: "m1", placeId: "1", section: "Restaurant", name: "Breakfast platter", description: "Eggs, bread, tea & fruit", priceKes: 650, imageUrl: photo("photo-1504674900247-0877df9cc836") },
  { id: "m2", placeId: "1", section: "Restaurant", name: "Grilled tilapia", description: "Served with ugali & greens", priceKes: 950, imageUrl: photo("photo-1512621776951-a57141f2eefd") },
  { id: "m3", placeId: "1", section: "Restaurant", name: "Ugali & sukuma", description: "Local staple plate", priceKes: 450, imageUrl: photo("photo-1546069901-ba9599a7e63c") },
  { id: "m4", placeId: "1", section: "Hotel services", name: "Airport pickup", description: "One-way transfer", priceKes: 1200, imageUrl: photo("photo-1566073771259-6a8506099945") },
  { id: "m5", placeId: "1", section: "Hotel services", name: "Laundry", description: "Per load", priceKes: 300, imageUrl: photo("photo-1571896349842-33c89424de2d") },
  // Hope Clinic
  { id: "m6", placeId: "2", section: "Care packages", name: "Full body check-up", description: "Consult, labs & report", priceKes: 2500, imageUrl: photo("photo-1576091160399-112ba8d25d1d") },
  { id: "m7", placeId: "2", section: "Care packages", name: "Child wellness", description: "Vaccination & review", priceKes: 1200, imageUrl: photo("photo-1584515933487-779824d29309") },
  { id: "m8", placeId: "2", section: "Pharmacy", name: "Essential medicines", description: "Prescription items", priceKes: 400, imageUrl: photo("photo-1584308666744-24d5c474f2ae") },
  // Kakuma District Hospital
  { id: "m9", placeId: "3", section: "Care packages", name: "Emergency consultation", description: "Priority triage & consult", priceKes: 1500, imageUrl: photo("photo-1519494026892-80bbd2d6fd0d") },
  { id: "m10", placeId: "3", section: "Lab & diagnostics", name: "Malaria test", description: "Rapid test", priceKes: 350, imageUrl: photo("photo-1579154204601-01588f351e67") },
  { id: "m11", placeId: "3", section: "Lab & diagnostics", name: "X-ray", description: "Per view", priceKes: 900, imageUrl: photo("photo-1576091160399-112ba8d25d1d") },
  // Sunrise Inn
  { id: "m12", placeId: "4", section: "Restaurant", name: "Tea & mandazi", description: "Morning snack", priceKes: 200, imageUrl: photo("photo-1546069901-ba9599a7e63c") },
  { id: "m13", placeId: "4", section: "Restaurant", name: "Lunch set", description: "Main dish & drink", priceKes: 600, imageUrl: photo("photo-1565299624946-b28f40a0ae38") },
  { id: "m14", placeId: "4", section: "Hotel services", name: "Wi-Fi", description: "Complimentary", priceKes: 0, imageUrl: photo("photo-1571896349842-33c89424de2d") },
  // Amani Clinic
  { id: "m15", placeId: "5", section: "Care packages", name: "Antenatal package", description: "Check-ups & supplements", priceKes: 3000, imageUrl: photo("photo-1559839734-2b71ea197ec2") },
  { id: "m16", placeId: "5", section: "Lab & diagnostics", name: "Pregnancy test", description: "Same-day result", priceKes: 500, imageUrl: photo("photo-1579154204601-01588f351e67") },
  // Rafiki Hospital
  { id: "m17", placeId: "6", section: "Care packages", name: "Surgery consultation", description: "Specialist review", priceKes: 2000, imageUrl: photo("photo-1559839734-2b71ea197ec2") },
  { id: "m18", placeId: "6", section: "Lab & diagnostics", name: "Full blood count", description: "Lab test", priceKes: 750, imageUrl: photo("photo-1579154204601-01588f351e67") },
];

export function getPlace(id: string) { return places.find((p) => p.id === id); }
export function getDoctors(placeId: string) { return doctors.filter((d) => d.placeId === placeId); }
export function getServices(placeId: string) { return services.filter((s) => s.placeId === placeId); }
export function getRooms(placeId: string) { return rooms.filter((r) => r.placeId === placeId); }
export function getMenu(placeId: string) { return menuItems.filter((m) => m.placeId === placeId); }
export function getMenuSections(placeId: string): { section: string; items: MenuItem[] }[] {
  const items = getMenu(placeId);
  const sections: { section: string; items: MenuItem[] }[] = [];
  for (const item of items) {
    let group = sections.find((s) => s.section === item.section);
    if (!group) { group = { section: item.section, items: [] }; sections.push(group); }
    group.items.push(item);
  }
  return sections;
}