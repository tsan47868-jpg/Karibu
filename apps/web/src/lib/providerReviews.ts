export type ProviderReview = {
  id: string;
  providerId: string;
  customerName: string;
  rating: number;
  text: string;
  createdAt: string;
  response: string;
};

const REVIEWS_KEY = "karibu_provider_reviews";

function isProviderReview(value: unknown): value is ProviderReview {
  if (typeof value !== "object" || value === null) return false;
  const review = value as Record<string, unknown>;
  return (
    typeof review.id === "string" &&
    typeof review.providerId === "string" &&
    typeof review.customerName === "string" &&
    typeof review.rating === "number" &&
    Number.isInteger(review.rating) &&
    review.rating >= 1 &&
    review.rating <= 5 &&
    typeof review.text === "string" &&
    typeof review.createdAt === "string" &&
    typeof review.response === "string"
  );
}

export function loadProviderReviews(): ProviderReview[] {
  const stored = window.localStorage.getItem(REVIEWS_KEY);
  if (!stored) return [];
  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || !parsed.every(isProviderReview)) {
    throw new Error(
      "Provider review data in this browser is invalid. Clear this site's browser data to reset the prototype.",
    );
  }
  return parsed;
}

function saveProviderReviews(reviews: ProviderReview[]) {
  window.localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
  window.dispatchEvent(new Event("karibu:provider-reviews-updated"));
}

export function createProviderReview(review: ProviderReview): ProviderReview {
  const reviews = loadProviderReviews();
  saveProviderReviews([review, ...reviews]);
  return review;
}

export function respondToProviderReview(
  reviewId: string,
  providerId: string,
  response: string,
): ProviderReview[] {
  const reviews = loadProviderReviews();
  let updated = false;
  const next = reviews.map((review) => {
    if (review.id !== reviewId || review.providerId !== providerId) {
      return review;
    }
    updated = true;
    return { ...review, response };
  });
  if (!updated) throw new Error("This review could not be found.");
  saveProviderReviews(next);
  return next.filter((review) => review.providerId === providerId);
}
