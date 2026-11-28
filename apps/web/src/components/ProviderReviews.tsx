"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import {
  loadProviderReviews,
  respondToProviderReview,
  type ProviderReview,
} from "@/lib/providerReviews";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";

export default function ProviderReviews({ providerId }: { providerId: string }) {
  const revision = useLocalStorageRevision("karibu:provider-reviews-updated");
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const { reviews, loadError } = useMemo(() => {
    if (revision < 0 || typeof window === "undefined") {
      return { reviews: [] as ProviderReview[], loadError: "" };
    }
    try {
      return {
        reviews: loadProviderReviews().filter(
          (review) => review.providerId === providerId,
        ),
        loadError: "",
      };
    } catch (loadError) {
      return {
        reviews: [] as ProviderReview[],
        loadError:
          loadError instanceof Error
            ? loadError.message
            : "Could not load customer reviews.",
      };
    }
  }, [providerId, revision]);

  const saveResponse = (review: ProviderReview) => {
    setError("");
    setNotice("");
    const response = (responses[review.id] ?? "").trim();
    if (!response) {
      setError("Write a response before saving.");
      return;
    }
    try {
      respondToProviderReview(review.id, providerId, response);
      setNotice("Your review response has been saved.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save your response.",
      );
    }
  };

  const average =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : 0;

  return (
    <section className="provider-dashboard-card provider-reviews-card">
      <div className="provider-dashboard-card-heading">
        <span className="provider-dashboard-icon">
          <Icon name="star" size={19} />
        </span>
        <div>
          <span className="provider-eyebrow">CUSTOMER FEEDBACK</span>
          <h2>Reviews</h2>
        </div>
        {reviews.length > 0 && (
          <span className="provider-reviews-average">
            <Icon name="star" size={14} /> {average.toFixed(1)} · {reviews.length}
          </span>
        )}
      </div>
      <p className="provider-reviews-intro">
        Read feedback and post a public response. Reviews are stored in this
        browser prototype.
      </p>
      {error && <p className="provider-form-error" role="alert">{error}</p>}
      {loadError && <p className="provider-form-error" role="alert">{loadError}</p>}
      {notice && <p className="provider-dashboard-notice" role="status">{notice}</p>}

      {reviews.length ? (
        <div className="provider-review-list">
          {reviews.map((review) => (
            <article className="provider-review-item" key={review.id}>
              <div className="provider-review-heading">
                <strong>{review.customerName}</strong>
                <span><Icon name="star" size={14} /> {review.rating}/5</span>
                <time dateTime={review.createdAt}>
                  {new Date(review.createdAt).toLocaleDateString()}
                </time>
              </div>
              <p>{review.text || "No written comment."}</p>
              <label className="provider-field">
                <span>{review.response ? "Your response" : "Reply to this review"}</span>
                <textarea
                  value={responses[review.id] ?? review.response}
                  onChange={(event) =>
                    setResponses((current) => ({
                      ...current,
                      [review.id]: event.target.value,
                    }))
                  }
                  rows={3}
                  maxLength={500}
                />
              </label>
              <button
                type="button"
                className="provider-primary-button"
                onClick={() => saveResponse(review)}
              >
                {review.response ? "Update response" : "Post response"}
              </button>
            </article>
          ))}
        </div>
      ) : (
        <div className="provider-reviews-empty">
          <span><Icon name="star" size={22} /></span>
          <strong>No reviews yet</strong>
          <p>Customer reviews for your place will appear here.</p>
        </div>
      )}
    </section>
  );
}
