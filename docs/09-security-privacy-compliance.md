# 9. Security, privacy, and healthcare compliance

Hotels and clinics do not have the same data sensitivity.

Hotel bookings may contain guest names, contact details, and check-in dates. Healthcare bookings may reveal that someone is seeking a particular medical service.

Kenya's Data Protection Act treats health data as sensitive personal data. The ODPC publishes guidance on processing health data:

- [ODPC — Guidance on processing health data](https://www.odpc.go.ke/wp-content/uploads/2024/02/ODPC-Guidance-Note-on-Processing-of-Health-Data.pdf)

## Protections

| Area | Production requirement |
| --- | --- |
| Authentication | Secure sessions and OTP verification |
| Passwords | Strong password hashing |
| Access | Role-based permissions |
| Database | Encryption at rest |
| Communication | HTTPS / TLS |
| Health data | Strict access restrictions |
| Audit | Record access to sensitive records |
| Backups | Encrypted automatic backups |
| Documents | Private storage and temporary access links |
| Privacy | Consent, retention, and deletion procedures |

Do not collect symptoms, medical history, or diagnosis information in the MVP. For booking, collect only what is needed to arrange the appointment: selected service, provider, date, and time.

Design the system with data-controller and data-processor responsibilities in mind. Obtain Kenyan legal and data-protection advice before production. ODPC registration requirements may apply to both healthcare and hospitality activities.

## Emergency handling

Emergency assistance is not an ordinary booking.

If someone needs urgent medical help:

- Show an emergency call option.
- Show nearby emergency-capable facilities.
- Display their location and contact details.
- Show Kenya's emergency numbers: **999** and **112**.
- Do not require registration, payment, or a booking before showing emergency information.

A directory cannot guarantee emergency response or facility capacity. Display verified information and state that limitation clearly.
