import type { UserSchema } from "@insforge/sdk";
import { insforge } from "@/lib/insforge";

export type CustomerProfileDetails = {
  fullName: string;
  email: string;
  phone?: string;
};

export type CustomerSignUpResult = {
  user: UserSchema | null;
  requiresVerification: boolean;
};

export function getCustomerRedirectPath(search: string): string {
  const requestedPath = new URLSearchParams(search).get("next");
  if (
    !requestedPath ||
    !requestedPath.startsWith("/") ||
    requestedPath.startsWith("//") ||
    requestedPath.includes("\\")
  ) {
    return "/";
  }

  try {
    const target = new URL(requestedPath, "https://karibu.invalid");
    if (target.origin !== "https://karibu.invalid") return "/";
    return `${target.pathname}${target.search}${target.hash}`;
  } catch {
    return "/";
  }
}

export function getCustomerAuthHref(
  destination: "login" | "signup",
  search: string,
): string {
  const redirectPath = getCustomerRedirectPath(search);
  return redirectPath === "/"
    ? `/${destination}`
    : `/${destination}?next=${encodeURIComponent(redirectPath)}`;
}

const OAUTH_INTENT_KEY = "karibu.customer.oauthIntent";
const OAUTH_NEXT_KEY = "karibu.customer.oauthNext";

/**
 * The OAuth callback must use a fixed, allow-listed URL, so the intended
 * in-app destination is kept in sessionStorage for the round trip.
 */
export function rememberCustomerOAuthIntent(redirectPath: string): void {
  sessionStorage.setItem(OAUTH_INTENT_KEY, "1");
  sessionStorage.setItem(OAUTH_NEXT_KEY, redirectPath);
}

export function peekCustomerOAuthIntent(): string | null {
  if (sessionStorage.getItem(OAUTH_INTENT_KEY) !== "1") return null;
  return getCustomerRedirectPath(
    `?next=${encodeURIComponent(sessionStorage.getItem(OAUTH_NEXT_KEY) || "/")}`,
  );
}

export function clearCustomerOAuthIntent(): void {
  sessionStorage.removeItem(OAUTH_INTENT_KEY);
  sessionStorage.removeItem(OAUTH_NEXT_KEY);
}

/**
 * Consume the intent synchronously. React StrictMode invokes effects twice in
 * development, so the first callback must claim the intent before it awaits
 * anything or the profile would be provisioned twice.
 */
export function claimCustomerOAuthIntent(): string | null {
  const redirectPath = peekCustomerOAuthIntent();
  clearCustomerOAuthIntent();
  return redirectPath;
}

export function authErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (error instanceof Error && error.message) return error.message;
  if (
    error &&
    typeof error === "object" &&
    "message" in error &&
    typeof error.message === "string" &&
    error.message
  ) {
    return error.message;
  }
  return fallback;
}

export async function getCurrentCustomer(): Promise<UserSchema | null> {
  const { data, error } = await insforge.auth.getCurrentUser();
  if (error) throw error;
  return data?.user ?? null;
}

export async function signInCustomer(
  email: string,
  password: string,
): Promise<UserSchema> {
  const { data, error } = await insforge.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  if (!data?.user) throw new Error("InsForge did not return a user.");
  return data.user;
}

/** Customer-only Google sign-in; provider login pages never call this. */
export async function signInCustomerWithGoogle(
  redirectPath: string,
): Promise<void> {
  if (typeof window === "undefined") {
    throw new Error("Google sign-in is only available in the browser.");
  }

  rememberCustomerOAuthIntent(redirectPath);
  try {
    // Returning to the current login/signup URL keeps the allow-list small.
    const redirectTo = `${window.location.origin}${window.location.pathname}`;
    const { data, error } = await insforge.auth.signInWithOAuth("google", {
      redirectTo,
      additionalParams: { prompt: "select_account" },
      skipBrowserRedirect: true,
    });
    if (error) throw error;
    if (!data.url) throw new Error("Google did not return a sign-in URL.");
    window.location.href = data.url;
  } catch (error) {
    clearCustomerOAuthIntent();
    throw error;
  }
}

/**
 * Wait for the SDK's automatic `insforge_code` exchange, then make sure the
 * Google account has the same app-level rows as an email/password customer.
 */
export async function finishCustomerOAuthSignIn(
  redirectPath: string,
): Promise<string> {
  const user = await getCurrentCustomer();
  if (!user) throw new Error("Google sign-in was not completed.");
  await ensureCustomerProfile(user, {
    fullName: user.profile?.name ?? "",
    email: user.email,
  });
  return redirectPath;
}

export async function signUpCustomer(
  details: CustomerProfileDetails,
  password: string,
): Promise<CustomerSignUpResult> {
  const { data, error } = await insforge.auth.signUp({
    email: details.email,
    password,
    name: details.fullName,
  });
  if (error) throw error;

  return {
    user: data?.user ?? null,
    requiresVerification: Boolean(data?.requireEmailVerification),
  };
}

export async function verifyCustomerEmail(
  email: string,
  otp: string,
): Promise<UserSchema> {
  const { data, error } = await insforge.auth.verifyEmail({ email, otp });
  if (error) throw error;
  if (!data?.user) throw new Error("InsForge did not verify that code.");
  return data.user;
}

export async function resendCustomerVerification(email: string): Promise<void> {
  const { error } = await insforge.auth.resendVerificationEmail({ email });
  if (error) throw error;
}

export async function signOutCustomer(): Promise<void> {
  const { error } = await insforge.auth.signOut();
  if (error) throw error;
}

/**
 * InsForge owns `auth.users`; Karibu keeps app-level fields in `public.users`
 * and `public.customer_profiles`. This makes both rows exist for a signed-in
 * customer and is safe to call again for an existing account.
 */
export async function ensureCustomerProfile(
  user: Pick<UserSchema, "id" | "email">,
  details?: Partial<CustomerProfileDetails>,
): Promise<void> {
  const fullName = details?.fullName?.trim() || "";
  const email = details?.email?.trim() || user.email;
  const phone = details?.phone?.trim() || undefined;
  const profileUpdate = {
    ...(fullName ? { full_name: fullName } : {}),
    ...(email ? { email } : {}),
    ...(phone ? { phone } : {}),
  };

  // Upserts keep this idempotent: repeated callbacks, StrictMode effects, or
  // double submits cannot race into a second primary-key insert.
  const { error: userUpsertError } = await insforge.database
    .from("users")
    .upsert([{ id: user.id, ...profileUpdate }], { onConflict: "id" });

  if (userUpsertError) throw userUpsertError;

  const { error: customerUpsertError } = await insforge.database
    .from("customer_profiles")
    .upsert([{ user_id: user.id }], {
      onConflict: "user_id",
      ignoreDuplicates: true,
    });

  if (customerUpsertError) throw customerUpsertError;
}
