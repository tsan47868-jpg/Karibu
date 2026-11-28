"use client";

import { useEffect, useState } from "react";
import type { UserSchema } from "@insforge/sdk";
import { getCurrentCustomer } from "@/lib/customerAuth";

export function useCurrentCustomer() {
  const [user, setUser] = useState<UserSchema | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    getCurrentCustomer()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return { user, isLoading, setUser };
}
