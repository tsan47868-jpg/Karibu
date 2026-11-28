"use client";

import Link from "next/link";
import { useState, type FormEvent, type ReactNode } from "react";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";
import {
  registerProvider,
  type ProviderDetails,
  type ProviderType,
} from "@/lib/providerAccounts";
type SignupStep = 0 | 1 | 2;

const providerTypes: {
  id: ProviderType;
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    id: "hotel",
    title: "Hotel",
    description: "Rooms, rates, and guest amenities",
    icon: "hotel",
  },
  {
    id: "clinic",
    title: "Clinic",
    description: "Outpatient care and appointments",
    icon: "clinic",
  },
  {
    id: "hospital",
    title: "Hospital",
    description: "Departments, beds, and emergency care",
    icon: "hospital",
  },
];

const servicesByType: Record<ProviderType, string[]> = {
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

const emptyDetails: ProviderDetails = {
  facilityName: "",
  town: "Kakuma",
  address: "",
  licenseNumber: "",
  services: [],
  roomRate: "",
  roomTypes: [],
  checkIn: "",
  checkOut: "",
  consultationFee: "",
  openingHours: "",
  bedCapacity: "",
};

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="provider-field">
      <span>{label}</span>
      {children}
    </label>
  );
}

export default function ProviderSignupPage() {
  const [step, setStep] = useState<SignupStep>(0);
  const [providerType, setProviderType] = useState<ProviderType | "">("");
  const [details, setDetails] = useState<ProviderDetails>(emptyDetails);
  const [account, setAccount] = useState({
    email: "",
    password: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signupError, setSignupError] = useState("");

  const updateDetail = <K extends keyof ProviderDetails>(
    key: K,
    value: ProviderDetails[K],
  ) => setDetails((current) => ({ ...current, [key]: value }));

  const toggleOption = (key: "services" | "roomTypes", value: string) => {
    const current = details[key];
    updateDetail(
      key,
      (current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]) as ProviderDetails[typeof key],
    );
  };

  const continueSignup = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSignupError("");
    if (step === 0) {
      setStep(1);
    } else if (step === 1 && providerType) {
      setStep(2);
    } else if (step === 2 && providerType) {
      setIsSubmitting(true);
      try {
        await registerProvider({
          email: account.email,
          password: account.password,
          phone: account.phone,
          providerType,
          details,
        });
        setAccount((current) => ({ ...current, password: "" }));
        setSubmitted(true);
      } catch (error) {
        setSignupError(
          error instanceof Error
            ? error.message
            : "Could not create your provider account.",
        );
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const selectedProvider = providerTypes.find(
    (provider) => provider.id === providerType,
  );

  return (
    <DesktopPageLayout activeHref="/provider-signup">
      <div className="provider-signup-page">
        <header className="provider-signup-header">
          <Link href="/" className="provider-back-link">
            <Icon name="chevron" size={16} />
            Back to Karibu
          </Link>
          <Link href="/provider-login" className="provider-header-note">
            Already registered? Log in
            <Icon name="chevron" size={15} />
          </Link>
        </header>

        <section className="provider-signup-layout">
          <aside className="provider-signup-intro">
            <span className="provider-intro-mark">
              <Icon name="building" size={25} />
            </span>
            <span className="provider-eyebrow">GROW WITH KARIBU</span>
            <h1>Bring your services closer to the community.</h1>
            <p>
              Create a provider account, tell us what you offer, and help
              people in Kakuma find the right care or stay.
            </p>
            <div className="provider-intro-points">
              <span>
                <Icon name="verified" size={17} />
                One account for your business
              </span>
              <span>
                <Icon name="search" size={17} />
                Show the services you provide
              </span>
              <span>
                <Icon name="calendar" size={17} />
                Manage bookings in one place
              </span>
            </div>
          </aside>

          <section className="provider-signup-card">
            <div className="provider-card-heading">
              <div>
                <span className="provider-eyebrow">
                  {submitted ? "REGISTRATION" : `STEP ${step + 1} OF 3`}
                </span>
                <h2>
                  {submitted
                    ? "You’re all set"
                    : step === 0
                      ? "Create your account"
                      : step === 1
                        ? "What do you provide?"
                        : "Tell us about your facility"}
                </h2>
              </div>
              {selectedProvider && (
                <span className={`tag tag-${selectedProvider.id}`}>
                  {selectedProvider.title}
                </span>
              )}
            </div>

            {!submitted && (
              <div
                className="provider-stepper"
                aria-label={`Step ${step + 1} of 3`}
              >
                {["Account", "Provider type", "Facility details"].map(
                  (label, index) => (
                    <div
                      key={label}
                      className={`provider-step ${index <= step ? "active" : ""}`}
                    >
                      <span>{index + 1}</span>
                      <small>{label}</small>
                    </div>
                  ),
                )}
              </div>
            )}

            {submitted ? (
              <div className="provider-submission-message" role="status">
                <span>
                  <Icon name="verified" size={22} />
                </span>
                <h3>Your {selectedProvider?.title.toLowerCase()} profile is ready.</h3>
                <p>
                  This prototype saved your account in this browser only. It
                  is not a secure online account and will not sync to another
                  device.
                </p>
                <Link
                  className="provider-primary-button provider-dashboard-link"
                  href="/provider-dashboard"
                >
                  Open your dashboard <Icon name="chevron" size={17} />
                </Link>
              </div>
            ) : (
              <form className="provider-signup-form" onSubmit={continueSignup}>
                <p className="provider-prototype-warning">
                  Prototype only: accounts stay in this browser. Don’t use a
                  real or reused password.
                </p>
                {signupError && (
                  <p className="provider-form-error" role="alert">
                    {signupError}
                  </p>
                )}
                {step === 0 && (
                  <div className="provider-fields">
                    <p className="provider-form-copy">
                      Start with the email, password, and phone number you’ll
                      use to manage your provider account.
                    </p>
                    <Field label="Email address">
                      <input
                        type="email"
                        autoComplete="email"
                        value={account.email}
                        onChange={(event) =>
                          setAccount((current) => ({
                            ...current,
                            email: event.target.value,
                          }))
                        }
                        required
                        placeholder="you@business.com"
                      />
                    </Field>
                    <Field label="Password">
                      <input
                        type="password"
                        autoComplete="new-password"
                        value={account.password}
                        onChange={(event) =>
                          setAccount((current) => ({
                            ...current,
                            password: event.target.value,
                          }))
                        }
                        minLength={8}
                        required
                        placeholder="At least 8 characters"
                      />
                    </Field>
                    <Field label="Phone number">
                      <input
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={account.phone}
                        onChange={(event) =>
                          setAccount((current) => ({
                            ...current,
                            phone: event.target.value,
                          }))
                        }
                        required
                        placeholder="+254 700 000 000"
                      />
                    </Field>
                  </div>
                )}

                {step === 1 && (
                  <div className="provider-type-options">
                    <p className="provider-form-copy">
                      Choose the type that best describes your business. We’ll
                      tailor the next form to your services.
                    </p>
                    {providerTypes.map((provider) => (
                      <label
                        key={provider.id}
                        className={`provider-type-option ${providerType === provider.id ? "selected" : ""}`}
                      >
                        <input
                          type="radio"
                          name="providerType"
                          value={provider.id}
                          checked={providerType === provider.id}
                          onChange={() => setProviderType(provider.id)}
                          required
                        />
                        <span className={`provider-type-icon ${provider.id}`}>
                          <Icon name={provider.icon} size={22} />
                        </span>
                        <span className="provider-type-description">
                          <strong>{provider.title}</strong>
                          <small>{provider.description}</small>
                        </span>
                        <span className="provider-radio-indicator" />
                      </label>
                    ))}
                  </div>
                )}

                {step === 2 && providerType && (
                  <div className="provider-fields">
                    <p className="provider-form-copy">
                      Add the details people need to find and choose your{" "}
                      {providerType}.
                    </p>
                    <Field
                      label={
                        providerType === "hotel"
                          ? "Hotel name"
                          : providerType === "clinic"
                            ? "Clinic name"
                            : "Hospital name"
                      }
                    >
                      <input
                        value={details.facilityName}
                        onChange={(event) =>
                          updateDetail("facilityName", event.target.value)
                        }
                        autoComplete="organization"
                        required
                        placeholder="Name shown to customers"
                      />
                    </Field>
                    <div className="provider-field-row">
                      <Field label="Town / area">
                        <input
                          value={details.town}
                          onChange={(event) =>
                            updateDetail("town", event.target.value)
                          }
                          required
                          placeholder="Kakuma"
                        />
                      </Field>
                      <Field label="Street address or landmark">
                        <input
                          value={details.address}
                          onChange={(event) =>
                            updateDetail("address", event.target.value)
                          }
                          required
                          placeholder="How to find you"
                        />
                      </Field>
                    </div>
                    <p className="provider-default-location-note">
                      Location starts as Kakuma, Kenya. You can change it in
                      your dashboard.
                    </p>
                    <Field label="Business / facility licence number">
                      <input
                        value={details.licenseNumber}
                        onChange={(event) =>
                          updateDetail("licenseNumber", event.target.value)
                        }
                        required
                        placeholder="Used during provider verification"
                      />
                    </Field>

                    {providerType === "hotel" ? (
                      <>
                        <fieldset className="provider-choice-group">
                          <legend>Room types available</legend>
                          <div className="provider-choice-grid">
                            {["Single", "Double", "Twin", "Family"].map(
                              (roomType) => (
                                <label
                                  key={roomType}
                                  className="provider-checkbox-option"
                                >
                                  <input
                                    type="checkbox"
                                    checked={details.roomTypes.includes(roomType)}
                                    onChange={() =>
                                      toggleOption("roomTypes", roomType)
                                    }
                                  />
                                  {roomType}
                                </label>
                              ),
                            )}
                          </div>
                        </fieldset>
                        <div className="provider-field-row">
                          <Field label="Starting room rate (KES / night)">
                            <input
                              type="number"
                              min="0"
                              value={details.roomRate}
                              onChange={(event) =>
                                updateDetail("roomRate", event.target.value)
                              }
                              required
                              placeholder="e.g. 2500"
                            />
                          </Field>
                          <Field label="Check-in time">
                            <input
                              type="time"
                              value={details.checkIn}
                              onChange={(event) =>
                                updateDetail("checkIn", event.target.value)
                              }
                              required
                            />
                          </Field>
                          <Field label="Check-out time">
                            <input
                              type="time"
                              value={details.checkOut}
                              onChange={(event) =>
                                updateDetail("checkOut", event.target.value)
                              }
                              required
                            />
                          </Field>
                        </div>
                      </>
                    ) : (
                      <>
                        {providerType === "hospital" && (
                          <Field label="Number of inpatient beds">
                            <input
                              type="number"
                              min="0"
                              value={details.bedCapacity}
                              onChange={(event) =>
                                updateDetail("bedCapacity", event.target.value)
                              }
                              required
                              placeholder="Total bed capacity"
                            />
                          </Field>
                        )}
                        <div className="provider-field-row">
                          <Field label="Starting consultation fee (KES)">
                            <input
                              type="number"
                              min="0"
                              value={details.consultationFee}
                              onChange={(event) =>
                                updateDetail(
                                  "consultationFee",
                                  event.target.value,
                                )
                              }
                              required
                              placeholder="e.g. 500"
                            />
                          </Field>
                          <Field
                            label={
                              providerType === "hospital"
                                ? "Operating hours"
                                : "Clinic hours"
                            }
                          >
                            <input
                              value={details.openingHours}
                              onChange={(event) =>
                                updateDetail("openingHours", event.target.value)
                              }
                              required
                              placeholder={
                                providerType === "hospital"
                                  ? "e.g. 24 hours"
                                  : "e.g. Mon–Sat, 8am–6pm"
                              }
                            />
                          </Field>
                        </div>
                      </>
                    )}

                    <fieldset className="provider-choice-group">
                      <legend>
                        {providerType === "hotel"
                          ? "Amenities and guest services"
                          : providerType === "clinic"
                            ? "Clinical services offered"
                            : "Departments and hospital services"}
                      </legend>
                      <div className="provider-choice-grid">
                        {servicesByType[providerType].map((service) => (
                          <label
                            key={service}
                            className="provider-checkbox-option"
                          >
                            <input
                              type="checkbox"
                              checked={details.services.includes(service)}
                              onChange={() => toggleOption("services", service)}
                            />
                            {service}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  </div>
                )}

                <div className="provider-form-actions">
                  {step > 0 ? (
                    <button
                      className="provider-secondary-button"
                      type="button"
                      onClick={() =>
                        setStep((current) => (current - 1) as SignupStep)
                      }
                    >
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    className="provider-primary-button"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Creating account..."
                      : step === 2
                        ? "Complete signup"
                        : "Continue"}
                    <Icon name="chevron" size={17} />
                  </button>
                </div>
                {step === 0 && (
                  <p className="provider-terms-note">
                    By continuing, you agree to Karibu’s{" "}
                    <Link href="/terms">Terms</Link> and{" "}
                    <Link href="/privacy">Privacy Policy</Link>.
                  </p>
                )}
              </form>
            )}
          </section>
        </section>
      </div>
    </DesktopPageLayout>
  );
}
