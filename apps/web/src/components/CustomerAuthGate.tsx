"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import Icon from "@/components/Icon";

export default function CustomerAuthGate({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    if (!isLoaded || isSignedIn) return;
    const next = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    router.replace(`/sign-in?redirect_url=${encodeURIComponent(next)}`);
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded || !isSignedIn) {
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
