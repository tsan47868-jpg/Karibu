"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent, type MouseEvent } from "react";
import CustomerGoogleButton from "@/components/CustomerGoogleButton";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";
import {
  authErrorMessage,
  ensureCustomerProfile,
  getCustomerAuthHref,
  getCustomerRedirectPath,
  getCurrentCustomer,
  resendCustomerVerification,
  signUpCustomer,
  verifyCustomerEmail,
  type CustomerProfileDetails,
} from "@/lib/customerAuth";
import { useCustomerOAuthCallback } from "@/lib/useCustomerOAuthCallback";

type Step = "details" | "verify";

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("details");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { googleCallbackError, clearGoogleCallbackError } =
    useCustomerOAuthCallback();
  const visibleError = error || googleCallbackError;

  const showError = (message: string) => {
    setError("");
    clearGoogleCallbackError();
    if (message) setError(message);
  };

  const details: CustomerProfileDetails = {
    fullName,
    email,
    phone,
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

  const finish = async () => {
    const user = await getCurrentCustomer();
    if (!user) throw new Error("Your session expired. Please log in again.");
    await ensureCustomerProfile(user, details);
    router.replace(getCustomerRedirectPath(window.location.search));
    router.refresh();
  };

  const submitDetails = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    showError("");
    setNotice("");

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await signUpCustomer(details, password);

      if (result.requiresVerification || !result.user) {
        setStep("verify");
        setNotice(`Enter the 6-digit code sent to ${email}.`);
        return;
      }

      await ensureCustomerProfile(result.user, details);
      router.replace(getCustomerRedirectPath(window.location.search));
      router.refresh();
    } catch (signupError) {
      showError(
        authErrorMessage(signupError, "Could not create your account. Please try again."),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const submitCode = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    showError("");
    setIsSubmitting(true);

    try {
      await verifyCustomerEmail(email, code.trim());
      await finish();
    } catch (verifyError) {
      showError(authErrorMessage(verifyError, "That verification code was not accepted."));
    } finally {
      setIsSubmitting(false);
    }
  };

  const resendCode = async () => {
    showError("");
    setIsSubmitting(true);
    try {
      await resendCustomerVerification(email);
      setNotice("Verification code resent. Check your inbox.");
    } catch (resendError) {
      showError(authErrorMessage(resendError, "Could not resend the code."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DesktopPageLayout activeHref="/signup">
      <div className="customer-auth-page">
        <header className="provider-signup-header">
          <Link href="/" className="provider-back-link">
            <Icon name="chevron" size={16} />
            Back to Karibu
          </Link>
          <Link
            href="/login"
            className="provider-header-note"
            onClick={forwardAuthLink("login")}
          >
            Log in instead
            <Icon name="chevron" size={15} />
          </Link>
        </header>

        <section className="customer-auth-card">
          <span className="provider-intro-mark">
            <Icon name={step === "verify" ? "shield" : "user"} size={25} />
          </span>
          <span className="provider-eyebrow">
            {step === "verify" ? "VERIFY EMAIL" : "KARIBU ACCOUNT"}
          </span>
          <h1>{step === "verify" ? "Check your email" : "Create your account"}</h1>
          <p className="provider-form-copy">
            {step === "verify"
              ? "Verify your email to finish setting up your Karibu account."
              : "Save places, manage bookings, and get help finding trusted care and stays."}
          </p>

          {notice && (
            <p className="customer-auth-notice" role="status">
              {notice}
            </p>
          )}
          {visibleError && (
            <p className="provider-form-error" role="alert">
              {visibleError}
            </p>
          )}

          {step === "details" ? (
            <>
              <form className="customer-auth-form" onSubmit={submitDetails}>
              <label className="provider-field" htmlFor="signup-name">
                <span>Full name</span>
                <input
                  id="signup-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={fullName}
                  onChange={(event) => setFullName(event.target.value)}
                  required
                  placeholder="Your name"
                />
              </label>

              <label className="provider-field" htmlFor="signup-email">
                <span>Email address</span>
                <input
                  id="signup-email"
                  type="email"
                  name="email"
                  autoComplete="email"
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

              <label className="provider-field" htmlFor="signup-phone">
                <span>Phone number <small>(optional)</small></span>
                <input
                  id="signup-phone"
                  type="tel"
                  name="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="07xx xxx xxx"
                />
              </label>

              <label className="provider-field" htmlFor="signup-password">
                <span>Password</span>
                <input
                  id="signup-password"
                  type="password"
                  name="new-password"
                  autoComplete="new-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                />
              </label>

              <label className="provider-field" htmlFor="signup-confirm-password">
                <span>Confirm password</span>
                <input
                  id="signup-confirm-password"
                  type="password"
                  name="new-password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  required
                  minLength={6}
                  placeholder="Repeat your password"
                />
              </label>

              <button
                className="provider-primary-button customer-auth-submit"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating account..." : "Create account"}
                <Icon name="chevron" size={17} />
              </button>
              </form>
              <div className="customer-auth-divider">
                <span>or</span>
              </div>
              <CustomerGoogleButton onError={showError} />
            </>
          ) : (
            <form className="customer-auth-form" onSubmit={submitCode}>
              <label className="provider-field" htmlFor="signup-code">
                <span>Verification code</span>
                <input
                  id="signup-code"
                  className="customer-auth-code"
                  type="text"
                  name="one-time-code"
                  autoComplete="one-time-code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={code}
                  onChange={(event) => setCode(event.target.value.replace(/\D/g, ""))}
                  required
                  placeholder="000000"
                />
              </label>

              <button
                className="provider-primary-button customer-auth-submit"
                type="submit"
                disabled={isSubmitting || code.length !== 6}
              >
                {isSubmitting ? "Verifying..." : "Verify email"}
                <Icon name="chevron" size={17} />
              </button>
              <button
                className="customer-auth-resend"
                type="button"
                onClick={resendCode}
                disabled={isSubmitting}
              >
                Resend code
              </button>
            </form>
          )}

          <p className="customer-auth-alt">
            Already have an account?{" "}
            <Link href="/login" onClick={forwardAuthLink("login")}>
              Log in
            </Link>
          </p>
          <p className="customer-provider-note">
            Listing a business?{" "}
            <Link href="/provider-signup">Create a provider account</Link>
          </p>
        </section>
      </div>
    </DesktopPageLayout>
  );
}
