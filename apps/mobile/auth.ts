import * as SecureStore from "expo-secure-store";
import * as Linking from "expo-linking";
import * as WebBrowser from "expo-web-browser";
import { Platform } from "react-native";
import type { UserSchema } from "@insforge/sdk";
import { insforge } from "./insforge";

const SESSION_KEY = "karibu.customer.session";

type StoredSession = {
  accessToken: string;
  refreshToken?: string;
  user: UserSchema;
};

export type CustomerProfileDetails = {
  fullName: string;
  email: string;
  phone?: string;
};

export type CustomerSignUpResult = {
  user: UserSchema | null;
  requiresVerification: boolean;
};

// Expo web has no SecureStore; keep the session in memory there.
let memorySession: StoredSession | null = null;

export function authErrorMessage(error: unknown, fallback: string): string {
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

async function persistSession(session: StoredSession): Promise<void> {
  memorySession = session;
  insforge.setAccessToken(session.accessToken);

  try {
    if (await SecureStore.isAvailableAsync()) {
      await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session), {
        keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
      });
    }
  } catch {
    // The in-memory session still keeps the app usable for this launch.
  }
}

async function clearStoredSession(): Promise<void> {
  memorySession = null;
  insforge.setAccessToken(null);

  try {
    if (await SecureStore.isAvailableAsync()) {
      await SecureStore.deleteItemAsync(SESSION_KEY);
    }
  } catch {
    // Nothing else to do; the in-memory session is already cleared.
  }
}

async function loadStoredSession(): Promise<StoredSession | null> {
  try {
    if (!(await SecureStore.isAvailableAsync())) return memorySession;

    const raw = await SecureStore.getItemAsync(SESSION_KEY);
    if (!raw) return memorySession;

    const parsed = JSON.parse(raw) as StoredSession | null;
    if (!parsed?.accessToken || !parsed?.user?.id) {
      await clearStoredSession();
      return null;
    }
    return parsed;
  } catch {
    return memorySession;
  }
}

/**
 * Restore the previous session on app launch. If the access token expired,
 * exchange the stored refresh token and save the renewed session.
 */
export async function restoreSession(): Promise<UserSchema | null> {
  const stored = await loadStoredSession();
  if (!stored) return null;

  try {
    insforge.setAccessToken(stored.accessToken);
    const { data, error } = await insforge.auth.getCurrentUser();
    if (error) throw error;
    if (!data?.user) throw new Error("No current user");
    return data.user;
  } catch {
    if (!stored.refreshToken) {
      await clearStoredSession();
      return null;
    }

    try {
      const { data, error } = await insforge.auth.refreshSession({
        refreshToken: stored.refreshToken,
      });
      if (error) throw error;
      if (!data?.accessToken) throw new Error("Session refresh returned no token");

      const renewed: StoredSession = {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? stored.refreshToken,
        user: data.user ?? stored.user,
      };
      await persistSession(renewed);
      return renewed.user;
    } catch {
      await clearStoredSession();
      return null;
    }
  }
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
  if (!data?.accessToken || !data.user) {
    throw new Error("InsForge did not return a session.");
  }

  await persistSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    user: data.user,
  });
  return data.user;
}

/** Customer-only Google sign-in using InsForge's PKCE exchange. */
export async function signInCustomerWithGoogle(): Promise<UserSchema> {
  const redirectUrl = Linking.createURL("auth/callback");
  const { data, error } = await insforge.auth.signInWithOAuth("google", {
    redirectTo: redirectUrl,
    additionalParams: { prompt: "select_account" },
    skipBrowserRedirect: true,
  });
  if (error) throw error;
  if (!data.url || !data.codeVerifier) {
    throw new Error("Google did not return a sign-in URL.");
  }

  // Android custom tabs do not dismiss automatically on the deep link.
  const subscription =
    Platform.OS === "android"
      ? Linking.addEventListener("url", ({ url }) => {
          if (url.startsWith(redirectUrl)) WebBrowser.dismissBrowser();
        })
      : null;

  try {
    const result = await WebBrowser.openAuthSessionAsync(
      data.url,
      redirectUrl,
      { preferEphemeralSession: true },
    );
    if (result.type !== "success") {
      throw new Error("Google sign-in was cancelled.");
    }

    const code = new URL(result.url).searchParams.get("insforge_code");
    if (!code) throw new Error("Google sign-in did not return a code.");

    const { data: session, error: exchangeError } =
      await insforge.auth.exchangeOAuthCode(code, data.codeVerifier);
    if (exchangeError) throw exchangeError;
    if (!session?.accessToken || !session.user) {
      throw new Error("InsForge did not return a Google session.");
    }

    await persistSession({
      accessToken: session.accessToken,
      refreshToken: session.refreshToken,
      user: session.user,
    });
    await ensureCustomerProfile(session.user, {
      fullName: session.user.profile?.name ?? "",
      email: session.user.email,
    });
    return session.user;
  } finally {
    subscription?.remove();
  }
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

  if (data?.requireEmailVerification || !data?.accessToken || !data.user) {
    return { user: data?.user ?? null, requiresVerification: true };
  }

  await persistSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    user: data.user,
  });
  return { user: data.user, requiresVerification: false };
}

export async function verifyCustomerEmail(
  email: string,
  otp: string,
): Promise<UserSchema> {
  const { data, error } = await insforge.auth.verifyEmail({ email, otp });
  if (error) throw error;
  if (!data?.accessToken || !data.user) {
    throw new Error("InsForge did not verify that code.");
  }

  await persistSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    user: data.user,
  });
  return data.user;
}

export async function resendCustomerVerification(email: string): Promise<void> {
  const { error } = await insforge.auth.resendVerificationEmail({ email });
  if (error) throw error;
}

export async function signOutCustomer(): Promise<void> {
  try {
    await insforge.auth.signOut();
  } finally {
    // Always clear local credentials, even if the server call fails offline.
    await clearStoredSession();
  }
}

/**
 * InsForge owns `auth.users`; Karibu keeps app-level fields in `public.users`
 * and `public.customer_profiles`.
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

  // The database signup trigger creates both profile rows. Keep the mobile
  // update limited to editable customer fields.
  if (Object.keys(profileUpdate).length > 0) {
    const { error: userUpdateError } = await insforge.database
      .from("users")
      .update(profileUpdate)
      .eq("id", user.id);
    if (userUpdateError) throw userUpdateError;
  }
}
