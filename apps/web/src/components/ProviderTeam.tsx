"use client";

import { useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import {
  updateProvider,
  type ProviderDoctor,
  type ProviderProfile,
} from "@/lib/providerAccounts";

export default function ProviderTeam({
  profile,
  onProfileChange,
}: {
  profile: ProviderProfile;
  onProfileChange: (profile: ProviderProfile) => void;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [error, setError] = useState("");

  if (profile.providerType === "hotel") return null;

  const resetForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setName("");
    setSpecialty("");
    setError("");
  };

  const saveDoctor = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !specialty.trim()) {
      setError("Enter the clinician's name and specialty.");
      return;
    }
    const doctor: ProviderDoctor = {
      id:
        editingId ??
        (typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `clinician-${Date.now()}-${Math.random().toString(36).slice(2)}`),
      name: name.trim(),
      specialty: specialty.trim(),
    };
    const doctors = editingId
      ? profile.doctors.map((current) =>
          current.id === editingId ? doctor : current,
        )
      : [...profile.doctors, doctor];
    try {
      onProfileChange(updateProvider(profile.id, { doctors }));
      resetForm();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save this team member.",
      );
    }
  };

  const editDoctor = (doctor: ProviderDoctor) => {
    setEditingId(doctor.id);
    setName(doctor.name);
    setSpecialty(doctor.specialty);
    setError("");
    setFormOpen(true);
  };

  const removeDoctor = (doctor: ProviderDoctor) => {
    if (!window.confirm(`Remove ${doctor.name} from the provider profile?`)) {
      return;
    }
    try {
      onProfileChange(
        updateProvider(profile.id, {
          doctors: profile.doctors.filter((current) => current.id !== doctor.id),
        }),
      );
      if (editingId === doctor.id) resetForm();
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Could not remove this team member.",
      );
    }
  };

  return (
    <section className="provider-dashboard-card provider-team-card">
      <div className="provider-dashboard-card-heading">
        <span className="provider-dashboard-icon">
          <Icon name="clinic" size={19} />
        </span>
        <div>
          <span className="provider-eyebrow">CLINICAL TEAM</span>
          <h2>Doctors and clinicians</h2>
        </div>
        <button
          className="provider-dashboard-edit-button"
          type="button"
          onClick={() => {
            if (formOpen && !editingId) {
              resetForm();
              return;
            }
            setEditingId(null);
            setName("");
            setSpecialty("");
            setError("");
            setFormOpen(true);
          }}
        >
          <Icon name="plus" size={15} />
          Add team member
        </button>
      </div>
      <p className="provider-team-intro">
        Add clinicians customers can select when requesting an appointment.
      </p>

      {error && <p className="provider-form-error" role="alert">{error}</p>}

      {formOpen && (
        <form className="provider-team-form" onSubmit={saveDoctor}>
          <label className="provider-field">
            <span>Name</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={80}
              placeholder="e.g. Dr. Amina Hassan"
            />
          </label>
          <label className="provider-field">
            <span>Specialty / role</span>
            <input
              value={specialty}
              onChange={(event) => setSpecialty(event.target.value)}
              required
              maxLength={80}
              placeholder="e.g. General practice"
            />
          </label>
          <div className="provider-edit-actions">
            <button
              className="provider-secondary-button"
              type="button"
              onClick={resetForm}
            >
              Cancel
            </button>
            <button className="provider-primary-button" type="submit">
              {editingId ? "Save changes" : "Add clinician"}
            </button>
          </div>
        </form>
      )}

      {profile.doctors.length ? (
        <ul className="provider-team-list">
          {profile.doctors.map((doctor) => (
            <li key={doctor.id}>
              <span className="provider-team-avatar">
                <Icon name="clinic" size={17} />
              </span>
              <span className="provider-team-details">
                <strong>{doctor.name}</strong>
                <small>{doctor.specialty}</small>
              </span>
              <span className="provider-team-actions">
                <button type="button" onClick={() => editDoctor(doctor)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => removeDoctor(doctor)}
                >
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="provider-team-empty">
          No clinicians listed yet. Add your team to support appointment requests.
        </p>
      )}
    </section>
  );
}
