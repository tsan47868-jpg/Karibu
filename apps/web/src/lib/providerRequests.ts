export type ProviderRequestStatus =
  | "pending"
  | "confirmed"
  | "declined"
  | "completed";

export type ProviderRequest = {
  id: string;
  providerId: string;
  providerName: string;
  providerType: "hotel" | "clinic" | "hospital";
  listingId: string;
  listingName: string;
  requestType: "stay" | "appointment" | "inquiry";
  customerName: string;
  customerPhone: string;
  startDate: string;
  endDate: string;
  guests: number;
  time: string;
  doctorName: string;
  note: string;
  amountKes: number;
  status: ProviderRequestStatus;
  createdAt: string;
};

const REQUESTS_KEY = "karibu_provider_requests";

function isProviderRequest(value: unknown): value is ProviderRequest {
  if (typeof value !== "object" || value === null) return false;
  const request = value as Record<string, unknown>;
  return (
    typeof request.id === "string" &&
    typeof request.providerId === "string" &&
    typeof request.providerName === "string" &&
    (request.providerType === "hotel" ||
      request.providerType === "clinic" ||
      request.providerType === "hospital") &&
    typeof request.listingId === "string" &&
    typeof request.listingName === "string" &&
    (request.requestType === "stay" ||
      request.requestType === "appointment" ||
      request.requestType === "inquiry") &&
    typeof request.customerName === "string" &&
    typeof request.customerPhone === "string" &&
    typeof request.startDate === "string" &&
    typeof request.endDate === "string" &&
    typeof request.guests === "number" &&
    Number.isInteger(request.guests) &&
    request.guests >= 1 &&
    typeof request.time === "string" &&
    typeof request.doctorName === "string" &&
    typeof request.note === "string" &&
    typeof request.amountKes === "number" &&
    Number.isFinite(request.amountKes) &&
    (request.status === "pending" ||
      request.status === "confirmed" ||
      request.status === "declined" ||
      request.status === "completed") &&
    typeof request.createdAt === "string"
  );
}

export function loadProviderRequests(): ProviderRequest[] {
  const stored = window.localStorage.getItem(REQUESTS_KEY);
  if (!stored) return [];

  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || !parsed.every(isProviderRequest)) {
    throw new Error(
      "Provider request data in this browser is invalid. Clear this site's browser data to reset the prototype.",
    );
  }
  return parsed;
}

function saveProviderRequests(requests: ProviderRequest[]) {
  window.localStorage.setItem(REQUESTS_KEY, JSON.stringify(requests));
  window.dispatchEvent(new Event("karibu:provider-requests-updated"));
}

export function createProviderRequest(
  request: ProviderRequest,
): ProviderRequest {
  const requests = loadProviderRequests();
  saveProviderRequests([request, ...requests]);
  return request;
}

export function updateProviderRequest(
  requestId: string,
  providerId: string,
  status: ProviderRequestStatus,
): ProviderRequest[] {
  const requests = loadProviderRequests();
  let updated = false;
  const next = requests.map((request) => {
    if (request.id !== requestId || request.providerId !== providerId) {
      return request;
    }
    updated = true;
    return { ...request, status };
  });
  if (!updated) throw new Error("This booking request could not be found.");
  saveProviderRequests(next);
  return next.filter((request) => request.providerId === providerId);
}
