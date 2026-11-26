# Hotel vs clinic — system architecture

One platform, two booking engines. They share identity, search, payments, and notifications. They do not share how a booking is made.

```mermaid
flowchart TD
  Platform["Nearby Places platform"] --> App["Customer application"]
  App --> Search["Search and discovery"]
  Search --> Category["Select category"]
  Category --> Hotel["Hotel booking system"]
  Category --> Clinic["Clinic / hospital booking system"]

  Hotel --> H1["Select hotel"]
  H1 --> H2["Choose room type"]
  H2 --> H3["Check-in and check-out dates"]
  H3 --> H4["Check room availability"]
  H4 --> H5["Calculate room price"]
  H5 --> H6["Reserve room"]

  Clinic --> C1["Select clinic or hospital"]
  C1 --> C2["Choose department"]
  C2 --> C3["Select doctor or service"]
  C3 --> C4["Choose appointment date and time"]
  C4 --> C5["Check available slots"]
  C5 --> C6["Reserve appointment"]

  H6 --> Shared["Shared booking services"]
  C6 --> Shared
  Shared --> Pay["Payment / M-Pesa"]
  Shared --> Confirm["Booking confirmation"]
  Shared --> Notify["SMS / WhatsApp notification"]
  Shared --> History["Customer booking history"]
```

## Main differences

**Hotel — room reservation**

- Rooms
- Check-in and check-out dates
- Nightly prices
- Number of guests
- Room availability
- Amenities

**Clinic / hospital — appointment reservation**

- Departments
- Doctors
- Medical services
- Appointment dates and times
- Consultation fees
- Available slots

## Database differences

| Component | Hotel | Clinic |
| --- | --- | --- |
| Main resource | Rooms | Doctors and services |
| Availability | Room inventory | Appointment slots |
| Pricing | Per night | Per consultation or service |
| Scheduling | Date range | Specific time |
| Staff | Receptionists | Doctors and medical staff |
| Extra information | Amenities | Departments |
| Booking details | Check-in and check-out | Appointment time |
| Verification | Business licences | Healthcare facility licences |

## What they share

```mermaid
flowchart TB
  DB["Shared platform database"]
  DB --> Users["User management<br/>Customers, staff, admins"]
  DB --> Providers["Provider management<br/>Hotels, clinics, hospitals"]
  DB --> Locations["Location management<br/>Coordinates, addresses, branches"]
  DB --> Bookings["Booking management<br/>Hotel bookings and clinic appointments"]
  DB --> Payments["Payment management<br/>M-Pesa and transaction records"]
  DB --> Notifications["Notifications<br/>SMS, WhatsApp, push"]
  DB --> Reviews["Reviews<br/>Customer feedback"]
```

## The architectural split

**Hotel engine:** `hotel_rooms`, `room_availability`, `hotel_booking_details`

**Clinic engine:** `doctors`, `services`, `appointment_slots`, `clinic_booking_details`

**Shared tables:** `users`, `providers`, `branches`, `bookings`, `payments`, `notifications`

Hotel and healthcare operations stay independent. Both use the same customer accounts, location search, payment infrastructure, and booking management.
