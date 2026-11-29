"use client";

import { useAuth, useUser } from "@clerk/nextjs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import Icon from "@/components/Icon";

const PUBLIC_PATHS = [
  "/sign-in",
  "/sign-up",
  "/provider-login",
  "/provider-signup",
  "/provider-place",
  "/provider-dashboard",
  "/provider-booking",
  "/about",
  "/acceptable-use",
  "/cookies",
  "/privacy",
  "/terms",
  "/landing",
];

function isPublicPath(pathname: string) {
  return PUBLIC_PATHS.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );
}

export default function ClerkAuthGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();
  const { user } = useUser();

  useEffect(() => {
    if (!isLoaded || isPublicPath(pathname)) return;

    if (!isSignedIn) {
      const next = `${pathname}${searchParams.size ? `?${searchParams.toString()}` : ""}`;
      router.replace(`/sign-in?redirect_url=${encodeURIComponent(next)}`);
      return;
    }

    if (pathname !== "/profile") {
      const metadata = user?.unsafeMetadata as Record<string, unknown> | undefined;
      const missingName = !user?.firstName && !user?.lastName && !user?.fullName;
      const missingPhone = typeof metadata?.phone !== "string" || !metadata.phone.trim();
      if (missingName || missingPhone) router.replace("/profile");
    }
  }, [isLoaded, isSignedIn, pathname, router, searchParams, user]);

  if (!isLoaded) {
    return (
      <div className="auth-gate" role="status" aria-live="polite">
        <span className="auth-gate-mark">
          <Icon name="shield" size={26} />
        </span>
        <p>Loading your Karibu account...</p>
      </div>
    );
  }

  if (!isSignedIn && !isPublicPath(pathname)) {
    return (
      <div className="auth-gate" role="status" aria-live="polite">
        <span className="auth-gate-mark">
          <Icon name="shield" size={26} />
        </span>
        <p>Sign in or create a Karibu account to continue.</p>
      </div>
    );
  }

  return children;
}
