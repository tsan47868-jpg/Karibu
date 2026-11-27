"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

const items = [
  { href: "/", icon: "home", label: "Home" },
  { href: "/search", icon: "search", label: "Search" },
  { href: "/bookings", icon: "calendar", label: "Bookings" },
  { href: "/saved", icon: "bookmark", label: "Saved" },
  { href: "/profile", icon: "user", label: "Profile" },
];

export default function BottomNav() {
  const path = usePathname();
  return (
    <nav className="bottom-nav">
      {items.map((it) => (
        <Link key={it.href} href={it.href} className={`nav-item ${path === it.href ? "active" : ""}`} aria-label={it.label}>
          <Icon name={it.icon} size={24} />
        </Link>
      ))}
      <Link href="/emergency" className="nav-fab" aria-label="Emergency">
        <Icon name="emergency" size={24} style={{ color: "#0b3b2e" }} />
      </Link>
    </nav>
  );
}