"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type MouseEvent } from "react";
import CustomerGoogleButton from "@/components/CustomerGoogleButton";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";
import {
  authErrorMessage,
  getCustomerAuthHref,
  getCustomerRedirectPath,
  signInCustomer,
} from "@/lib/customerAuth";
import { useCustomerOAuthCallback } from "@/lib/useCustomerOAuthCallback";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { googleCallbackError, clearGoogleCallbackError } =
    useCustomerOAuthCallback();
  const visibleError = error || googleCallbackError;

  const showError = (message: string) => {
    setError("");
    clearGoogleCallbackError();
    if (message) setError(message);
  };

  const forwardAuthLink =
    (destination: "login" | "signup") =>
    (event: MouseEvent<HTMLAnchorElement>) => {
      const href = getCustomerAuthHref(destination, window.location.search);
      if (href !== `/${destination}`) {
        event.preventDefault();
        router.push(href);
      }
    };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    showError("");
    setIsSubmitting(true);

    try {
      await signInCustomer(email.trim(), password);
      router.replace(getCustomerRedirectPath(window.location.search));
      router.refresh();
    } catch (loginError) {
      showError(
        authErrorMessage(loginError, "Could not log in. Check your email and password."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DesktopPageLayout activeHref="/login">
      <div className="customer-auth-page">
        <header className="provider-signup-header">
          <Link href="/" className="provider-back-link">
            <Icon name="chevron" size={16} />
            Back to Karibu
          </Link>
          <Link
            href="/signup"
            className="provider-header-note"
            onClick={forwardAuthLink("signup")}
          >
            Create account
            <Icon name="chevron" size={15} />
          </Link>
        </header>

        <section className="customer-auth-card">
          <span className="provider-intro-mark">
            <Icon name="user" size={25} />
          </span>
          <span className="provider-eyebrow">KARIBU ACCOUNT</span>
          <h1>Welcome back</h1>
          <p className="provider-form-copy">
            Log in to book a stay, request care, and keep your bookings and profile in one place.
          </p>

          {visibleError && (
            <p className="provider-form-error" role="alert">
              {visibleError}
            </p>
          )}

          <form className="customer-auth-form" onSubmit={submit}>
            <label className="provider-field" htmlFor="login-email">
              <span>Email address</span>
              <input
                id="login-email"
                type="email"
                name="email"
                autoComplete="username"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                inputMode="email"
                enterKeyHint="next"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="you@example.com"
              />
            </label>

            <label className="provider-field" htmlFor="login-password">
              <span>Password</span>
              <input
                id="login-password"
                type="password"
                name="password"
                autoComplete="current-password"
                enterKeyHint="go"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Your password"
              />
            </label>

            <button
              className="provider-primary-button customer-auth-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Log in"}
              <Icon name="chevron" size={17} />
            </button>
          </form>

          <div className="customer-auth-divider">
            <span>or</span>
          </div>
          <CustomerGoogleButton onError={showError} />

          <p className="customer-auth-alt">
            New to Karibu?{" "}
            <Link href="/signup" onClick={forwardAuthLink("signup")}>
              Create an account
            </Link>
          </p>
          <p className="customer-provider-note">
            Listing a hotel, clinic, or hospital?{" "}
            <Link href="/provider-login">Provider login</Link>
          </p>
        </section>
      </div>
    </DesktopPageLayout>
  );
}
