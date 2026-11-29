"use client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useUser } from "@clerk/nextjs";
import BottomNav from "@/components/BottomNav";
import DesktopPageLayout from "@/components/DesktopPageLayout";
import Icon from "@/components/Icon";

export default function Profile() {
  const { isLoaded, user } = useUser();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("undisclosed");
  const [emergencyName, setEmergencyName] = useState("");
  const [emergencyPhone, setEmergencyPhone] = useState("");
  const [preferredCurrency, setPreferredCurrency] = useState("KES");
  const [message, setMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isLoaded || !user) return;
    const metadata = (user.unsafeMetadata ?? {}) as Record<string, string>;
    const frame = window.requestAnimationFrame(() => {
      setFullName(user.fullName?.trim() || "");
      setPhone(metadata.phone || "");
      setDateOfBirth(metadata.dateOfBirth || "");
      setGender(metadata.gender || "undisclosed");
      setEmergencyName(metadata.emergencyContactName || "");
      setEmergencyPhone(metadata.emergencyContactPhone || "");
      setPreferredCurrency(metadata.preferredCurrency || "KES");
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isLoaded, user]);

  const saveProfile = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;
    setMessage("");

    const name = fullName.trim();
    const mobile = phone.trim();
    if (!name) {
      setMessage("Please enter your full name.");
      return;
    }
    if (!mobile) {
      setMessage("Please enter a phone number.");
      return;
    }

    setIsSaving(true);
    try {
      const nameParts = name.split(/\s+/);
      const firstName = nameParts.shift() || "";
      const lastName = nameParts.join(" ");
      await user.update({
        firstName,
        lastName,
        unsafeMetadata: {
          phone: mobile,
          dateOfBirth,
          gender,
          emergencyContactName: emergencyName.trim(),
          emergencyContactPhone: emergencyPhone.trim(),
          preferredCurrency,
        },
      });
      setMessage("Profile details saved.");
    } catch {
      setMessage("Could not save your profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  if (!isLoaded || !user) {
    return (
      <DesktopPageLayout activeHref="/profile">
        <div className="auth-gate" role="status" aria-live="polite">Loading profile...</div>
      </DesktopPageLayout>
    );
  }

  const email = user.primaryEmailAddress?.emailAddress || "";

  return (
    <DesktopPageLayout activeHref="/profile">
      <div className="phone-frame">
        <div className="app-page-content" style={{ position: "relative", zIndex: 1, padding: "56px 20px 120px" }}>
        <h1 className="h1" style={{ marginBottom: 12 }}>Profile</h1>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>{fullName || "Karibu user"}</div>
          <div className="small">{email}</div>
        </div>
        <form className="glass card provider-signup-form" onSubmit={saveProfile} style={{ marginBottom: 12 }}>
          <div className="provider-fields">
            <label className="provider-field">
              <span>Full name *</span>
              <input value={fullName} onChange={(event) => setFullName(event.target.value)} autoComplete="name" required />
            </label>
            <label className="provider-field">
              <span>Phone number *</span>
              <input value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" inputMode="tel" placeholder="+254 700 000 000" required />
            </label>
            <label className="provider-field">
              <span>Email</span>
              <input value={email} readOnly />
            </label>
            <label className="provider-field">
              <span>Date of birth</span>
              <input type="date" value={dateOfBirth} onChange={(event) => setDateOfBirth(event.target.value)} />
            </label>
            <label className="provider-field">
              <span>Gender</span>
              <select value={gender} onChange={(event) => setGender(event.target.value)}>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
                <option value="undisclosed">Prefer not to say</option>
              </select>
            </label>
            <label className="provider-field">
              <span>Emergency contact name</span>
              <input value={emergencyName} onChange={(event) => setEmergencyName(event.target.value)} autoComplete="name" />
            </label>
            <label className="provider-field">
              <span>Emergency contact phone</span>
              <input value={emergencyPhone} onChange={(event) => setEmergencyPhone(event.target.value)} autoComplete="tel" inputMode="tel" />
            </label>
            <label className="provider-field">
              <span>Preferred currency</span>
              <select value={preferredCurrency} onChange={(event) => setPreferredCurrency(event.target.value)}>
                <option value="KES">KES - Kenyan shilling</option>
                <option value="USD">USD - US dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="GBP">GBP - British pound</option>
              </select>
            </label>
          </div>
          {message && <p className="provider-form-error" role="status">{message}</p>}
          <button className="provider-primary-button" type="submit" disabled={isSaving}>
            {isSaving ? "Saving..." : "Save profile"}
            <Icon name="chevron" size={17} />
          </button>
        </form>
        <div className="glass card" style={{ marginBottom: 12 }}>
          <div style={{ fontWeight: 700, marginBottom: 6 }}>Privacy & data</div>
          <p className="small">Your health data is protected. Manage consent and exports here.</p>
        </div>
        <Link href="/bookings" className="btn btn-ghost" style={{ width: "100%", marginBottom: 8 }}>My bookings</Link>
        <Link href="/saved" className="btn btn-ghost" style={{ width: "100%", marginBottom: 8 }}>Saved places</Link>
        <Link href="/following" className="btn btn-ghost" style={{ width: "100%" }}>Following</Link>
        </div>
        <BottomNav />
      </div>
    </DesktopPageLayout>
  );
}