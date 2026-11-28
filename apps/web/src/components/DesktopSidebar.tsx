import Link from "next/link";
import Icon from "./Icon";

const navigation = [
  { href: "/", icon: "home", label: "Discover" },
  { href: "/search", icon: "search", label: "Search places" },
  { href: "/bookings", icon: "calendar", label: "My bookings" },
  { href: "/saved", icon: "bookmark", label: "Saved places" },
  { href: "/following", icon: "heart", label: "Following" },
];

export default function DesktopSidebar({ activeHref }: { activeHref: string }) {
  return (
    <aside className="home-sidebar">
      <Link href="/" className="home-brand" aria-label="Karibu home">
        <span className="home-brand-mark">
          <Icon name="plus" size={18} />
        </span>
        <span>Karibu</span>
      </Link>

      <div className="home-sidebar-location">
        <span className="home-location-icon">
          <Icon name="location" size={17} />
        </span>
        <span>
          <small>Your location</small>
          <strong>Kakuma, Kenya</strong>
        </span>
      </div>

      <nav className="home-side-nav" aria-label="Main navigation">
        <span className="home-nav-caption">MENU</span>
        {navigation.map((item) => {
          const active = item.href === activeHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`home-nav-link ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="home-sidebar-bottom">
        <Link href="/profile" className="home-profile-link">
          <span className="home-profile-avatar">K</span>
          <span>
            <strong>Guest</strong>
            <small>View profile</small>
          </span>
          <Icon name="chevron" size={16} />
        </Link>
      </div>
    </aside>
  );
}
