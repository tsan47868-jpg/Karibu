"use client";

import { useMemo, useState } from "react";
import Icon from "@/components/Icon";
import {
  loadProviderRequests,
  updateProviderRequest,
  type ProviderRequest,
  type ProviderRequestStatus,
} from "@/lib/providerRequests";
import useLocalStorageRevision from "@/lib/useLocalStorageRevision";

const requestStatusLabels: Record<ProviderRequestStatus, string> = {
  pending: "Awaiting reply",
  confirmed: "Confirmed",
  declined: "Declined",
  completed: "Completed",
};

function requestDate(request: ProviderRequest) {
  if (request.requestType === "inquiry") return "Service enquiry";
  if (request.requestType === "stay") {
    return `${request.startDate} to ${request.endDate}`;
  }
  return `${request.startDate}${request.time ? ` at ${request.time}` : ""}`;
}

export default function ProviderRequests({ providerId }: { providerId: string }) {
  const revision = useLocalStorageRevision("karibu:provider-requests-updated");
  const [error, setError] = useState("");
  const { requests, loadError } = useMemo(() => {
    if (revision < 0 || typeof window === "undefined") {
      return { requests: [] as ProviderRequest[], loadError: "" };
    }
    try {
      return {
        requests: loadProviderRequests().filter(
          (request) => request.providerId === providerId,
        ),
        loadError: "",
      };
    } catch (loadError) {
      return {
        requests: [] as ProviderRequest[],
        loadError:
          loadError instanceof Error
            ? loadError.message
            : "Could not load booking requests.",
      };
    }
  }, [providerId, revision]);

  const updateStatus = (
    request: ProviderRequest,
    status: ProviderRequestStatus,
  ) => {
    setError("");
    try {
      updateProviderRequest(request.id, providerId, status);
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Could not update this request.",
      );
    }
  };

  return (
    <section
      id="booking-requests"
      className="provider-dashboard-card provider-requests-card"
    >
      <div className="provider-dashboard-card-heading">
        <span className="provider-dashboard-icon">
          <Icon name="calendar" size={19} />
        </span>
        <div>
          <span className="provider-eyebrow">CUSTOMER REQUESTS</span>
          <h2>Bookings and appointments</h2>
        </div>
        <span className="provider-requests-count">
          {requests.filter((request) => request.status === "pending").length} pending
        </span>
      </div>
      <p className="provider-requests-intro">
        Review requests and confirm, decline, or complete them. Prototype
        requests are visible only in this browser.
      </p>
      {error && <p className="provider-form-error" role="alert">{error}</p>}
      {loadError && <p className="provider-form-error" role="alert">{loadError}</p>}
      <div className="provider-request-metrics" aria-label="Request summary">
        <div>
          <strong>{requests.length}</strong>
          <span>Total requests</span>
        </div>
        <div>
          <strong>{requests.filter((request) => request.status === "pending").length}</strong>
          <span>Awaiting reply</span>
        </div>
        <div>
          <strong>{requests.filter((request) => request.status === "completed").length}</strong>
          <span>Completed</span>
        </div>
      </div>

      {requests.length ? (
        <div className="provider-request-list">
          {requests.map((request) => (
            <article className="provider-request-item" key={request.id}>
              <div className="provider-request-heading">
                <div>
                  <strong>{request.listingName}</strong>
                  <span>{requestDate(request)}</span>
                </div>
                <span
                  className={`provider-request-status ${request.status}`}
                  aria-label={`Request status: ${requestStatusLabels[request.status]}`}
                >
                  {requestStatusLabels[request.status]}
                </span>
              </div>
              <dl className="provider-request-details">
                <div><dt>Customer</dt><dd>{request.customerName}</dd></div>
                <div><dt>Phone</dt><dd><a href={`tel:${request.customerPhone}`}>{request.customerPhone}</a></dd></div>
                {request.doctorName && (
                  <div><dt>Clinician</dt><dd>{request.doctorName}</dd></div>
                )}
                {request.requestType === "stay" && (
                  <div><dt>Guests</dt><dd>{request.guests}</dd></div>
                )}
                {request.amountKes > 0 && (
                  <div><dt>Estimated price</dt><dd>KES {request.amountKes}</dd></div>
                )}
              </dl>
              {request.note && (
                <p className="provider-request-note">{request.note}</p>
              )}
              <div className="provider-request-actions">
                {request.status === "pending" && (
                  <>
                    <button
                      type="button"
                      className="provider-primary-button"
                      onClick={() => updateStatus(request, "confirmed")}
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      className="provider-secondary-button"
                      onClick={() => updateStatus(request, "declined")}
                    >
                      Decline
                    </button>
                  </>
                )}
                {request.status === "confirmed" && (
                  <button
                    type="button"
                    className="provider-primary-button"
                    onClick={() => updateStatus(request, "completed")}
                  >
                    Mark completed
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="provider-requests-empty">
          <span><Icon name="calendar" size={22} /></span>
          <strong>No booking requests yet</strong>
          <p>Customer requests for your listed services and rooms will appear here.</p>
        </div>
      )}
    </section>
  );
}
