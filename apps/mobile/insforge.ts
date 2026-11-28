import "./shims/crypto";
import { createClient } from "@insforge/sdk";

const baseUrl = process.env.EXPO_PUBLIC_INSFORGE_BASE_URL;
const anonKey = process.env.EXPO_PUBLIC_INSFORGE_ANON_KEY;

if (!baseUrl || !anonKey) {
  throw new Error(
    "Missing InsForge public config. Set EXPO_PUBLIC_INSFORGE_BASE_URL and EXPO_PUBLIC_INSFORGE_ANON_KEY in apps/mobile/.env.local.",
  );
}

// React Native has no browser cookie jar, so use the mobile token flow and
// persist the returned refresh token ourselves in SecureStore.
export const insforge = createClient({
  baseUrl,
  anonKey,
  isServerMode: true,
  auth: {
    detectOAuthCallback: false,
  },
});
