export type ProviderType = "hotel" | "clinic" | "hospital";

export type ProviderDetails = {
  facilityName: string;
  town: string;
  address: string;
  licenseNumber: string;
  services: string[];
  roomRate: string;
  roomTypes: string[];
  checkIn: string;
  checkOut: string;
  consultationFee: string;
  openingHours: string;
  bedCapacity: string;
};

export type ProviderProfile = {
  id: string;
  email: string;
  phone: string;
  providerType: ProviderType;
  details: ProviderDetails;
  logoDataUrl: string | null;
  createdAt: string;
};

type StoredProviderAccount = ProviderProfile & {
  passwordSalt: string;
  passwordHash: string;
};

const ACCOUNTS_KEY = "karibu_provider_accounts";
const SESSION_KEY = "karibu_provider_session";
const PASSWORD_ITERATIONS = 310_000;

function isProviderType(value: unknown): value is ProviderType {
  return value === "hotel" || value === "clinic" || value === "hospital";
}

function isProviderDetails(value: unknown): value is ProviderDetails {
  if (typeof value !== "object" || value === null) return false;
  const details = value as Record<string, unknown>;
  return (
    typeof details.facilityName === "string" &&
    typeof details.town === "string" &&
    typeof details.address === "string" &&
    typeof details.licenseNumber === "string" &&
    Array.isArray(details.services) &&
    details.services.every((service) => typeof service === "string") &&
    typeof details.roomRate === "string" &&
    Array.isArray(details.roomTypes) &&
    details.roomTypes.every((roomType) => typeof roomType === "string") &&
    typeof details.checkIn === "string" &&
    typeof details.checkOut === "string" &&
    typeof details.consultationFee === "string" &&
    typeof details.openingHours === "string" &&
    typeof details.bedCapacity === "string"
  );
}

function isStoredProviderAccount(value: unknown): value is StoredProviderAccount {
  if (typeof value !== "object" || value === null) return false;
  const account = value as Record<string, unknown>;
  return (
    typeof account.id === "string" &&
    typeof account.email === "string" &&
    typeof account.phone === "string" &&
    isProviderType(account.providerType) &&
    isProviderDetails(account.details) &&
    (typeof account.logoDataUrl === "string" ||
      account.logoDataUrl === null) &&
    typeof account.createdAt === "string" &&
    typeof account.passwordSalt === "string" &&
    typeof account.passwordHash === "string"
  );
}

function readAccounts(): StoredProviderAccount[] {
  const stored = window.localStorage.getItem(ACCOUNTS_KEY);
  if (!stored) return [];

  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || !parsed.every(isStoredProviderAccount)) {
    throw new Error(
      "Provider account data on this browser is invalid. Clear the browser's site data and sign up again.",
    );
  }
  return parsed;
}

function getCrypto(): Crypto {
  if (!window.crypto?.subtle) {
    throw new Error(
      "Secure browser authentication is unavailable. Open Karibu over HTTPS or localhost.",
    );
  }
  return window.crypto;
}

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

function fromHex(value: string): Uint8Array {
  if (!/^(?:[0-9a-f]{2})+$/i.test(value)) {
    throw new Error("Stored provider credentials are invalid.");
  }
  return new Uint8Array(
    value.match(/.{2}/g)?.map((byte) => Number.parseInt(byte, 16)) ?? [],
  );
}

async function hashPassword(password: string, salt: Uint8Array) {
  const crypto = getCrypto();
  const saltBuffer = new ArrayBuffer(salt.byteLength);
  new Uint8Array(saltBuffer).set(salt);
  const material = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const digest = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      salt: saltBuffer,
      iterations: PASSWORD_ITERATIONS,
      hash: "SHA-256",
    },
    material,
    256,
  );
  return toHex(new Uint8Array(digest));
}

function asProfile(account: StoredProviderAccount): ProviderProfile {
  return {
    id: account.id,
    email: account.email,
    phone: account.phone,
    providerType: account.providerType,
    details: account.details,
    logoDataUrl: account.logoDataUrl,
    createdAt: account.createdAt,
  };
}

function writeAccounts(accounts: StoredProviderAccount[]) {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function saveSession(providerId: string) {
  window.localStorage.setItem(SESSION_KEY, providerId);
}

export async function registerProvider(input: {
  email: string;
  password: string;
  phone: string;
  providerType: ProviderType;
  details: ProviderDetails;
}): Promise<ProviderProfile> {
  const email = input.email.trim().toLowerCase();
  if (input.password.length < 8) {
    throw new Error("Choose a password with at least 8 characters.");
  }

  const accounts = readAccounts();
  if (accounts.some((account) => account.email === email)) {
    throw new Error("An account with this email already exists on this browser.");
  }

  const crypto = getCrypto();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const account: StoredProviderAccount = {
    id: crypto.randomUUID(),
    email,
    phone: input.phone.trim(),
    providerType: input.providerType,
    details: input.details,
    logoDataUrl: null,
    createdAt: new Date().toISOString(),
    passwordSalt: toHex(salt),
    passwordHash: await hashPassword(input.password, salt),
  };

  writeAccounts([...accounts, account]);
  saveSession(account.id);
  return asProfile(account);
}

export async function loginProvider(
  emailValue: string,
  password: string,
): Promise<ProviderProfile | null> {
  const email = emailValue.trim().toLowerCase();
  const account = readAccounts().find((item) => item.email === email);
  if (!account) return null;

  const passwordHash = await hashPassword(
    password,
    fromHex(account.passwordSalt),
  );
  if (passwordHash !== account.passwordHash) return null;

  saveSession(account.id);
  return asProfile(account);
}

export function getCurrentProvider(): ProviderProfile | null {
  const providerId = window.localStorage.getItem(SESSION_KEY);
  if (!providerId) return null;

  const account = readAccounts().find((item) => item.id === providerId);
  if (!account) {
    throw new Error(
      "This provider session is no longer valid. Please sign in again.",
    );
  }
  return asProfile(account);
}

export function updateProvider(
  providerId: string,
  updates: Partial<Pick<ProviderProfile, "details" | "logoDataUrl">>,
): ProviderProfile {
  const accounts = readAccounts();
  const accountIndex = accounts.findIndex((item) => item.id === providerId);
  if (accountIndex === -1) {
    throw new Error("Provider account was not found on this browser.");
  }

  const updatedAccount = { ...accounts[accountIndex], ...updates };
  accounts[accountIndex] = updatedAccount;
  writeAccounts(accounts);
  return asProfile(updatedAccount);
}

export function logoutProvider() {
  window.localStorage.removeItem(SESSION_KEY);
}
