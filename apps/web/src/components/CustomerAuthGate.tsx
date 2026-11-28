"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import { useCurrentCustomer } from "@/lib/useCurrentCustomer";

export default function CustomerAuthGate({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const { user, isLoading } = useCurrentCustomer();

  useEffect(() => {
    if (isLoading || user) return;
    const next = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    router.replace(`/login?next=${encodeURIComponent(next)}`);
  }, [isLoading, router, user]);

  if (isLoading || !user) {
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
