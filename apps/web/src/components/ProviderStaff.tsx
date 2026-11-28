"use client";

import { useState, type FormEvent } from "react";
import Icon from "@/components/Icon";
import {
  updateProvider,
  type ProviderProfile,
  type ProviderStaffMember,
} from "@/lib/providerAccounts";

export default function ProviderStaff({
  profile,
  onProfileChange,
}: {
  profile: ProviderProfile;
  onProfileChange: (profile: ProviderProfile) => void;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  const resetForm = () => {
    setFormOpen(false);
    setEditingId(null);
    setName("");
    setRole("");
    setPhone("");
    setError("");
  };

  const saveStaffMember = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedRole = role.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedRole || !trimmedPhone) {
      setError("Enter the team member's name, role, and phone number.");
      return;
    }

    const staffMember: ProviderStaffMember = {
      id:
        editingId ??
        (typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `staff-${Date.now()}-${Math.random().toString(36).slice(2)}`),
      name: trimmedName,
      role: trimmedRole,
      phone: trimmedPhone,
    };
    const staff = editingId
      ? profile.staff.map((current) =>
          current.id === editingId ? staffMember : current,
        )
      : [...profile.staff, staffMember];
    try {
      onProfileChange(updateProvider(profile.id, { staff }));
      resetForm();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Could not save this team member.",
      );
    }
  };

  const editStaffMember = (staffMember: ProviderStaffMember) => {
    setEditingId(staffMember.id);
    setName(staffMember.name);
    setRole(staffMember.role);
    setPhone(staffMember.phone);
    setError("");
    setFormOpen(true);
  };

  const removeStaffMember = (staffMember: ProviderStaffMember) => {
    if (!window.confirm(`Remove ${staffMember.name} from the team?`)) return;
    try {
      onProfileChange(
        updateProvider(profile.id, {
          staff: profile.staff.filter((current) => current.id !== staffMember.id),
        }),
      );
      if (editingId === staffMember.id) resetForm();
    } catch (removeError) {
      setError(
        removeError instanceof Error
          ? removeError.message
          : "Could not remove this team member.",
      );
    }
  };

  return (
    <section
      id="provider-team"
      className="provider-dashboard-card provider-team-card"
    >
      <div className="provider-dashboard-card-heading">
        <span className="provider-dashboard-icon">
          <Icon name="phone" size={19} />
        </span>
        <div>
          <span className="provider-eyebrow">YOUR TEAM</span>
          <h2>Assistants and staff</h2>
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
            setRole("");
            setPhone("");
            setError("");
            setFormOpen(true);
          }}
        >
          <Icon name="plus" size={15} />
          Add team member
        </button>
      </div>
      <p className="provider-team-intro">
        Add assistants or staff customers can contact. Their name, role, and
        call number appear on your public provider page.
      </p>

      {error && <p className="provider-form-error" role="alert">{error}</p>}

      {formOpen && (
        <form className="provider-team-form" onSubmit={saveStaffMember}>
          <label className="provider-field">
            <span>Name</span>
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              maxLength={80}
              placeholder="e.g. Amina Hassan"
            />
          </label>
          <label className="provider-field">
            <span>Role</span>
            <input
              value={role}
              onChange={(event) => setRole(event.target.value)}
              required
              maxLength={80}
              placeholder="e.g. Receptionist"
            />
          </label>
          <label className="provider-field">
            <span>Call number</span>
            <input
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
              maxLength={30}
              autoComplete="tel"
              placeholder="e.g. +254 700 000 000"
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
              {editingId ? "Save changes" : "Add team member"}
            </button>
          </div>
        </form>
      )}

      {profile.staff.length ? (
        <ul className="provider-team-list">
          {profile.staff.map((staffMember) => (
            <li key={staffMember.id}>
              <span className="provider-team-avatar">
                <Icon name="phone" size={17} />
              </span>
              <span className="provider-team-details">
                <strong>{staffMember.name}</strong>
                <small>{staffMember.role}</small>
                <a className="provider-team-phone" href={`tel:${staffMember.phone}`}>
                  {staffMember.phone}
                </a>
              </span>
              <span className="provider-team-actions">
                <button type="button" onClick={() => editStaffMember(staffMember)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => removeStaffMember(staffMember)}
                >
                  Remove
                </button>
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="provider-team-empty">
          No assistants or staff added yet. Add a contact when your team is
          ready to take customer calls.
        </p>
      )}
    </section>
  );
}
