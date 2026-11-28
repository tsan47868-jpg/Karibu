import type { ReactNode } from "react";
import DesktopSidebar from "@/components/DesktopSidebar";

export default function DesktopPageLayout({
  activeHref,
  children,
}: {
  activeHref: string;
  children: ReactNode;
}) {
  return (
    <div className="app-page-dashboard">
      <DesktopSidebar activeHref={activeHref} />
      <main className="app-page-main">{children}</main>
    </div>
  );
}
