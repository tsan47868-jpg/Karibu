"use client";

import { useUser } from "@clerk/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import Icon from "@/components/Icon";

const PUBLIC_PATHS = [
  "/sign-in",
  "/sign-up",
  "/login",
  "/signup",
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
  const { isLoaded, isSignedIn, user } = useUser();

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
      const hasProfilePhone =
        typeof metadata?.phone === "string" && metadata.phone.trim().length > 0;
      const hasClerkPhone = user?.phoneNumbers?.some((entry) =>
        Boolean(entry.phoneNumber?.trim()),
      );
      if (missingName || (!hasProfilePhone && !hasClerkPhone)) {
        try {
          if (!sessionStorage.getItem("karibu:profile-prompted")) {
            sessionStorage.setItem("karibu:profile-prompted", "1");
            router.replace("/profile");
          }
        } catch {
          // Storage can be unavailable in private browsing; skip the one-time prompt.
        }
      }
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
