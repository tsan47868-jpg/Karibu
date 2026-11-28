import type { ReactNode } from "react";
import { places } from "@karibu/shared";

export const dynamicParams = false;

export function generateStaticParams() {
  return places.map((place) => ({ id: place.id }));
}

export default function PlaceLayout({ children }: { children: ReactNode }) {
  return children;
}
