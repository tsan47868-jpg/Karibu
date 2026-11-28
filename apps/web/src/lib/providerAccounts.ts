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

export type CatalogKind = "menu" | "product" | "service" | "offer";

export type CatalogItem = {
  id: string;
  kind: CatalogKind;
  name: string;
  description: string;
  section: string;
  priceKes: number;
  originalPriceKes: number | null;
  imageDataUrl: string | null;
  available: boolean;
  expiresAt: string;
  roomType?: string;
  guestCapacity?: number | null;
  amenities?: string[];
};

export type ProviderStaffMember = {
  id: string;
  name: string;
  role: string;
  phone: string;
};

export type ProviderDoctor = {
  id: string;
  name: string;
  specialty: string;
};

export type ProviderCoordinates = {
  latitude: number;
  longitude: number;
};

export type ProviderProfile = {
  id: string;
  email: string;
  phone: string;
  providerType: ProviderType;
  details: ProviderDetails;
  catalog: CatalogItem[];
  staff: ProviderStaffMember[];
  doctors: ProviderDoctor[];
  coordinates: ProviderCoordinates | null;
  logoDataUrl: string | null;
  createdAt: string;
};

export const providerServicesByType: Record<ProviderType, string[]> = {
  hotel: [
    "Wi-Fi",
    "Breakfast",
    "Restaurant",
    "Parking",
    "Accessible rooms",
    "Airport transfer",
  ],
  clinic: [
    "General consultation",
    "Maternity",
    "Dental care",
    "Laboratory",
    "Pharmacy",
    "Imaging",
    "Vaccination",
  ],
  hospital: [
    "24-hour emergency",
    "Inpatient wards",
    "Surgery",
    "Maternity",
    "Laboratory",
    "Radiology",
    "Pharmacy",
    "Intensive care",
  ],
};

export const providerRoomTypes = ["Single", "Double", "Twin", "Family"];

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

function isCatalogItem(value: unknown): value is CatalogItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    (item.kind === "menu" ||
      item.kind === "product" ||
      item.kind === "service" ||
      item.kind === "offer") &&
    typeof item.name === "string" &&
    typeof item.description === "string" &&
    typeof item.section === "string" &&
    typeof item.priceKes === "number" &&
    Number.isFinite(item.priceKes) &&
    item.priceKes >= 0 &&
    (item.originalPriceKes === null ||
      (typeof item.originalPriceKes === "number" &&
        Number.isFinite(item.originalPriceKes) &&
        item.originalPriceKes >= 0)) &&
    (item.imageDataUrl === undefined ||
      item.imageDataUrl === null ||
      typeof item.imageDataUrl === "string") &&
    typeof item.available === "boolean" &&
    typeof item.expiresAt === "string" &&
    (item.roomType === undefined || typeof item.roomType === "string") &&
    (item.guestCapacity === undefined ||
      item.guestCapacity === null ||
      (typeof item.guestCapacity === "number" &&
        Number.isInteger(item.guestCapacity) &&
        item.guestCapacity > 0)) &&
    (item.amenities === undefined ||
      (Array.isArray(item.amenities) &&
        item.amenities.every((amenity) => typeof amenity === "string")))
  );
}

function isProviderStaffMember(value: unknown): value is ProviderStaffMember {
  if (typeof value !== "object" || value === null) return false;
  const staffMember = value as Record<string, unknown>;
  return (
    typeof staffMember.id === "string" &&
    typeof staffMember.name === "string" &&
    typeof staffMember.role === "string" &&
    typeof staffMember.phone === "string"
  );
}

function isProviderDoctor(value: unknown): value is ProviderDoctor {
  if (typeof value !== "object" || value === null) return false;
  const doctor = value as Record<string, unknown>;
  return (
    typeof doctor.id === "string" &&
    typeof doctor.name === "string" &&
    typeof doctor.specialty === "string"
  );
}

function isProviderCoordinates(value: unknown): value is ProviderCoordinates {
  if (typeof value !== "object" || value === null) return false;
  const coordinates = value as Record<string, unknown>;
  return (
    typeof coordinates.latitude === "number" &&
    Number.isFinite(coordinates.latitude) &&
    coordinates.latitude >= -90 &&
    coordinates.latitude <= 90 &&
    typeof coordinates.longitude === "number" &&
    Number.isFinite(coordinates.longitude) &&
    coordinates.longitude >= -180 &&
    coordinates.longitude <= 180
  );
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
    (account.catalog === undefined ||
      (Array.isArray(account.catalog) && account.catalog.every(isCatalogItem))) &&
    (account.staff === undefined ||
      (Array.isArray(account.staff) &&
        account.staff.every(isProviderStaffMember))) &&
    (account.doctors === undefined ||
      (Array.isArray(account.doctors) &&
        account.doctors.every(isProviderDoctor))) &&
    (account.coordinates === undefined ||
      account.coordinates === null ||
      isProviderCoordinates(account.coordinates)) &&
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
  return parsed.map((account) => ({
    ...account,
    catalog: (account.catalog ?? []).map((item) => ({
      ...item,
      imageDataUrl: item.imageDataUrl ?? null,
      roomType: item.roomType ?? "",
      guestCapacity: item.guestCapacity ?? null,
      amenities: item.amenities ?? [],
    })),
    staff: account.staff ?? [],
    doctors: account.doctors ?? [],
    coordinates: account.coordinates ?? null,
  }));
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
    catalog: account.catalog,
    staff: account.staff,
    doctors: account.doctors,
    coordinates: account.coordinates,
    logoDataUrl: account.logoDataUrl,
    createdAt: account.createdAt,
  };
}

function writeAccounts(accounts: StoredProviderAccount[]) {
  window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  window.dispatchEvent(new Event("karibu:providers-updated"));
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
    catalog: [],
    staff: [],
    doctors: [],
    coordinates: null,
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
  updates: Partial<
    Pick<
      ProviderProfile,
      | "details"
      | "catalog"
      | "staff"
      | "doctors"
      | "coordinates"
      | "logoDataUrl"
    >
  >,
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

export function getPublicProviders(): ProviderProfile[] {
  return readAccounts().map(asProfile);
}

export function getPublicProvider(
  providerId: string,
): ProviderProfile | null {
  const account = readAccounts().find((item) => item.id === providerId);
  return account ? asProfile(account) : null;
}

export function isCatalogItemExpired(
  item: CatalogItem,
  now = new Date(),
): boolean {
  const localDate = new Date(
    now.getTime() - now.getTimezoneOffset() * 60_000,
  )
    .toISOString()
    .slice(0, 10);
  return Boolean(item.expiresAt && item.expiresAt < localDate);
}
