# Karibu UI mockups

This folder holds the design mockups for Karibu. There are two generations:

- **`Karibu App Mockup.html`** — the original two-screen mockup. It is preserved unchanged.
- **`screens/`** — 23 standalone screens that cover the rest of the product described in `docs/`, drawn in the same green-glass visual language.

Start with **`Karibu Screens.html`**, the gallery. It shows every screen at 390 × 844 and links to each one full size.

## How to open

1. Open `docs/UI/Karibu Screens.html` in a browser (double-click works; no server needed).
2. Click a thumbnail or its **Open** hint to view a screen at full size.
3. Or open any file in `screens/` directly. Each file is self-contained apart from the shared `karibu.css`, `karibu.js` and local fonts.

No build step, package install or internet connection is required. Fonts are bundled in `screens/fonts/`.

## What is here

| # | File | Screen | Primary docs |
| --- | --- | --- | --- |
| 01 | `01-auth.html` | Phone → OTP sign-in, Google option | [02-identity](../02-identity.md), [07-accounts](../07-accounts-and-permissions.md) |
| 02 | `02-home.html` | Home: categories, nearby cards, role switcher | [05-nearby-search](../05-nearby-search.md), [12-mvp](../12-mvp-strategy.md) |
| 03 | `03-search.html` | Search, map pins, distance filters, filter sheet | [05-nearby-search](../05-nearby-search.md) |
| 04 | `04-hotel-detail.html` | Hotel detail: rooms, amenities, map, reviews | [08-booking](../08-booking-and-payments.md), [14-hotel-vs-clinic](../14-hotel-vs-clinic.md) |
| 05 | `05-hotel-booking.html` | Dates, guests, live totals, 30% deposit | [08-booking](../08-booking-and-payments.md) |
| 06 | `06-payment.html` | M-Pesa STK pending → verified callback → receipt | [08-booking](../08-booking-and-payments.md) |
| 07 | `07-clinic-detail.html` | Department, doctor, service, day and time | [08-booking](../08-booking-and-payments.md), [14-hotel-vs-clinic](../14-hotel-vs-clinic.md) |
| 08 | `08-appointment.html` | Patient details, payment choice, confirmation | [08-booking](../08-booking-and-payments.md) |
| 09 | `09-booking-history.html` | Upcoming, completed, cancelled, detail sheets | [08-booking](../08-booking-and-payments.md) |
| 10 | `10-saved.html` | Saved shortlist with category filters | [04-database](../04-database-architecture.md) |
| 11 | `11-profile.html` | Identity, stats, privacy, role switch | [07-accounts](../07-accounts-and-permissions.md) |
| 12 | `12-notifications.html` | Booking, payment and system updates | [04-database](../04-database-architecture.md) |
| 13 | `13-emergency.html` | 999/112 first, nearby facilities, no sign-in | [09-security-privacy](../09-security-privacy-compliance.md) |
| 14 | `14-review.html` | Stars, category ratings, text counter, photos | [04-database](../04-database-architecture.md) |
| 20 | `20-provider-overview.html` | Arrivals, occupancy, revenue, payouts | [07-accounts](../07-accounts-and-permissions.md) |
| 21 | `21-provider-rooms.html` | Rates, availability, publishing switches | [08-booking](../08-booking-and-payments.md) |
| 22 | `22-provider-reservations.html` | Arrivals, in-house, departures, check-in | [08-booking](../08-booking-and-payments.md) |
| 23 | `23-provider-clinic.html` | Appointments, doctors, services, capacity | [08-booking](../08-booking-and-payments.md) |
| 24 | `24-provider-verification.html` | Document checklist, renewals, audit timeline | [03-verification](../03-verification.md) |
| 30 | `30-admin-verification.html` | Pending, renewals, appeals, review sheet | [03-verification](../03-verification.md) |
| 31 | `31-admin-providers.html` | Search, risk-first list, suspension actions | [07-accounts](../07-accounts-and-permissions.md) |
| 32 | `32-admin-transactions.html` | M-Pesa receipts, splits, unmatched money | [08-booking](../08-booking-and-payments.md) |
| 33 | `33-admin-analytics.html` | Bookings, mix, funnel, retention | [12-mvp](../12-mvp-strategy.md) |

The original `Karibu App Mockup.html` contains two screens: Home and Clinic detail / quick book.

## Gap report

The original mockup was a good visual starting point but covered only the discovery side of the customer app. The docs describe three roles, two booking engines and a verification and payments backbone. These screens close the visual gaps.

### Missing in the original mockup

| Area | Gap | Status |
| --- | --- | --- |
| Auth | No sign-in, OTP or role entry point | Added `01-auth.html` |
| Search | No search results page, map, distance filter or filter sheet | Added `03-search.html` |
| Hotel booking | No hotel detail, room selection, dates, guests or deposit | Added `04`, `05` |
| Payment | No M-Pesa STK flow, pending state, verified callback or receipt | Added `06-payment.html` |
| Clinic booking | Only service and time; no department, doctor or confirmation | Added `07` (department + doctor) and `08` |
| Booking history | No upcoming/completed/cancelled list or cancellation | Added `09-booking-history.html` |
| Saved | No favourites screen | Added `10-saved.html` |
| Profile | No account, privacy, payment methods or role switch | Added `11-profile.html` |
| Notifications | No reminder or confirmation inbox | Added `12-notifications.html` |
| Emergency | No emergency flow at all | Added `13-emergency.html` |
| Reviews | No rating or review submission | Added `14-review.html` |
| Provider | No dashboard, rooms, reservations, clinic ops or verification | Added `20`–`24` |
| Admin | No verification queue, provider management, ledger or analytics | Added `30`–`33` |

### Bugs fixed while reproducing the original screens

- **Emergency chip filtered the wrong thing.** In the original, “Emergency” behaved like an `open24` filter on the home list. It now links to the emergency screen, which puts 999/112 first and lists emergency-capable facilities without requiring sign-in.
- **Bottom navigation was inert.** Home, Search, Quick book, Saved and Profile now navigate.
- **Quick book skipped steps.** The original jumped from clinic detail straight to a time slot. The rebuilt flow includes department, doctor, service, time, patient details, payment choice and a confirmation state.
- **Clinic detail had no doctor selection.** Doctors, departments and services are now selectable before booking.
- **No payment or confirmation state.** The hotel flow now ends in an M-Pesa pending state, a verified success state with a booking reference, and a link to My bookings.
- **No provider or admin surface.** Both roles now have their own screens and navigation.

## Design system

`screens/karibu.css` and `screens/karibu.js` are shared by all screens.

- **Frame:** 390 × 844 phone, scrollable content, optional bottom nav, sheets and toast.
- **Palette:** deep forest ink, mint light, mint-green action colour, amber for hotels, blue for hospitals, red for emergency only.
- **Type:** Space Grotesk for display and prices, Inter for body.
- **Components:** glass cards, chips, tags, segmented controls, tabs, steppers, switches, stars, timelines, progress, data rows, maps and pins.
- **Interactions in `karibu.js`:** `K.toast`, chips, tabs, segmented controls, switches, stars, search filtering, favourites, OTP, steppers, copy, sheets, simulated payment and review counters.

The implemented palette is documented in [15-brand.md](../15-brand.md). Category tags use the docs colours: hotel amber, clinic green, hospital blue, emergency red.

## Known limitations

- **No backend.** Every action is local. Payments, SMS, licence checks and M-Pesa callbacks are simulated with toasts and timers.
- **No persistence.** Refreshing a screen resets its state. There is no localStorage or database.
- **No real map.** The map is a CSS illustration with positioned pins, not a tile provider or geocoder.
- **No date picker.** Date fields show a toast instead of a calendar.
- **Fixed phone size.** Screens are designed for 390 × 844. The gallery scales them down; the screens themselves do not reflow for desktop.
- **Simplified verification.** Document review, duplicate checks and audit logs are represented, not implemented.
- **No insurance flow.** Insurance is only mentioned as a policy note; the MVP payment options are M-Pesa and pay-at-facility.
- **No accessibility audit.** Focus states, labels and reduced-motion behaviour are partially covered, but the mockups have not been tested with assistive technology.
- **Demo data only.** Names, prices, references and licences are fictional.
- **Original mockup untouched.** `Karibu App Mockup.html` is the source of truth for the original two screens; do not edit it when changing the new screens.

## File layout

```
docs/UI/
├── Karibu App Mockup.html      original two-screen mockup (unchanged)
├── Karibu Screens.html         gallery of every screen
├── README.md                   this file
└── screens/
    ├── karibu.css              shared design system
    ├── karibu.js               shared interactions
    ├── fonts/                  bundled Inter and Space Grotesk subsets
    ├── 01-auth.html
    ├── 02-home.html
    ├── ...
    ├── 24-provider-verification.html
    └── 30-admin-verification.html ... 33-admin-analytics.html
```
