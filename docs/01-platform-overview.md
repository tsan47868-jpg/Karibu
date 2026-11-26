# 1. How the platform should work

Karibu is a multi-provider location and booking platform. Customers discover, verify, and book hotels, clinics, and hospitals from one application.

Build it so it can grow. Do not create three separate applications or three separate databases.

## Foundation from the concept note

- Two main account types: customers and providers.
- Providers register their businesses, set locations, set opening hours, and upload photos.
- Customers discover nearby places on a map or in a list.
- Hotels offer rooms for date ranges.
- Clinics and hospitals offer appointments with doctors or services.
- A shared booking system handles confirmations and reminders.
- M-Pesa handles payments.
- Clinics must be verified, and health-related information must be protected.

## One platform, several categories

```mermaid
flowchart TB
  Platform["Nearby Places<br/>One application · One identity · Shared database"]
  Platform --> Hotels["Hotels<br/>Rooms and reservations"]
  Platform --> Clinics["Clinics<br/>Doctors and appointments"]
  Platform --> Hospitals["Hospitals<br/>Departments and services"]
  Platform --> Shared["Shared services<br/>Auth · Verification · Search · Bookings · Payments · Notifications"]
  Shared --> Apps["Customer app · Provider dashboard · Admin dashboard"]
```

Pharmacies, restaurants, or other services can be added later as another category without rebuilding the platform.
