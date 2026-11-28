"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";
import { loginProvider } from "@/lib/providerAccounts";

export default function ProviderLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const login = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      const profile = await loginProvider(email, password);
      if (!profile) {
        setError("Email or password is incorrect on this browser.");
        return;
      }
      router.push("/provider-dashboard");
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Could not log in to your provider account.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DesktopPageLayout activeHref="/provider-login">
      <div className="provider-auth-page">
        <header className="provider-signup-header">
          <Link href="/" className="provider-back-link">
            <Icon name="chevron" size={16} />
            Back to Karibu
          </Link>
          <Link href="/provider-signup" className="provider-header-note">
            Create provider account
            <Icon name="chevron" size={15} />
          </Link>
        </header>

        <section className="provider-auth-card">
          <span className="provider-intro-mark">
            <Icon name="building" size={25} />
          </span>
          <span className="provider-eyebrow">PROVIDER PORTAL</span>
          <h1>Welcome back</h1>
          <p className="provider-form-copy">
            Log in to manage your business profile and location.
          </p>

          <p className="provider-prototype-warning">
            Prototype only: log in works on the browser where you created your
            account. Don’t use a real or reused password.
          </p>
          {error && (
            <p className="provider-form-error" role="alert">
              {error}
            </p>
          )}

          <form className="provider-signup-form" onSubmit={login}>
            <label className="provider-field">
              <span>Email address</span>
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                placeholder="you@business.com"
              />
            </label>
            <label className="provider-field">
              <span>Password</span>
              <input
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                placeholder="Your password"
              />
            </label>
            <button
              className="provider-primary-button provider-auth-submit"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Logging in..." : "Log in"}
              <Icon name="chevron" size={17} />
            </button>
          </form>
          <p className="provider-auth-signup">
            New to Karibu? <Link href="/provider-signup">Create an account</Link>
          </p>
        </section>
      </div>
    </DesktopPageLayout>
  );
}
