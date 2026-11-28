"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  authErrorMessage,
  claimCustomerOAuthIntent,
  finishCustomerOAuthSignIn,
} from "@/lib/customerAuth";

export function useCustomerOAuthCallback() {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    // Claim first: StrictMode's second effect run must see no pending intent.
    const redirectPath = claimCustomerOAuthIntent();
    if (!redirectPath) return;

    finishCustomerOAuthSignIn(redirectPath)
      .then((destination) => {
        router.replace(destination);
        router.refresh();
      })
      .catch((callbackError) => {
        setError(
          authErrorMessage(callbackError, "Google sign-in could not be completed."),
        );
      });
  }, [router]);

  const clearError = useCallback(() => setError(""), []);

  return { googleCallbackError: error, clearGoogleCallbackError: clearError };
}
