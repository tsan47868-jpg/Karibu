# 4. Database architecture

**Recommended: PostgreSQL + PostGIS.**

PostgreSQL fits this platform better than a document database because:

- Hotels have rooms and reservations.
- Clinics have doctors and appointment schedules.
- Customers have bookings and payments.
- Providers can have multiple branches.
- Bookings involve transactions and relationships.
- Location search needs geographical indexing.

PostgreSQL handles relational data and transactions. PostGIS adds geographical search.

## A. Proposed tables

**1. Identity and access**

- `users`
- `roles`
- `user_roles`
- `customer_profiles`
- `provider_members`

**2. Business and locations**

- `organizations`
- `providers`
- `branches`
- `provider_documents`
- `verifications`
- `opening_hours`

**3. Hotels**

- `hotel_rooms`
- `room_types`
- `room_availability`
- `room_prices`

**4. Healthcare**

- `departments`
- `doctors`
- `doctor_credentials`
- `services`
- `appointment_slots`

**5. Booking and payments**

- `bookings`
- `booking_items`
- `payments`
- `payment_transactions`
- `booking_status_history`
- `hotel_booking_details`
- `clinic_booking_details`

**6. Platform services**

- `reviews`
- `notifications`
- `favorites`
- `audit_logs`
- `support_tickets`

## B. Relationships

One organization can own several branches. Every branch can offer different services.

```mermaid
erDiagram
  USERS ||--o| CUSTOMER_PROFILES : has
  USERS ||--o{ PROVIDER_MEMBERS : "is member of"
  ORGANIZATIONS ||--o{ PROVIDERS : owns
  PROVIDERS ||--o{ BRANCHES : operates
  PROVIDERS ||--o{ PROVIDER_DOCUMENTS : has
  PROVIDERS ||--o{ VERIFICATIONS : undergoes
  BRANCHES ||--o{ HOTEL_ROOMS : offers
  BRANCHES ||--o{ DOCTORS : employs
  BRANCHES ||--o{ SERVICES : provides
  HOTEL_ROOMS ||--o{ ROOM_AVAILABILITY : has
  DOCTORS ||--o{ APPOINTMENT_SLOTS : has
  USERS ||--o{ BOOKINGS : makes
  BRANCHES ||--o{ BOOKINGS : receives
  BOOKINGS ||--o| PAYMENTS : has
  BOOKINGS ||--o| HOTEL_BOOKING_DETAILS : "hotel details"
  BOOKINGS ||--o| CLINIC_BOOKING_DETAILS : "clinic details"
```

Use a shared `bookings` table. Keep hotel and healthcare details in separate tables.

![Database relationships diagram](assets/database-relationships.png)

```
bookings
--------
id
customer_id
branch_id
booking_type
status
total_amount
created_at
```

```
hotel_booking_details
---------------------
booking_id
room_id
check_in
check_out
guest_count
```

```
clinic_booking_details
----------------------
booking_id
doctor_id
service_id
appointment_slot_id
appointment_date
```

The platform can share booking, payment, cancellation, and notification behaviour without mixing the two booking processes.

## C. Preventing double bookings

Availability is enforced in the backend and the database. The frontend must not be the only check.

**Hotels**

- Check room availability.
- Lock or atomically reserve the inventory.
- Confirm that no overlapping reservation exists.
- Create a temporary hold while payment is pending.
- Confirm the booking when payment succeeds.
- Release expired holds automatically.

**Clinics**

- Every appointment slot has a capacity.
- A slot must not exceed that capacity.
- Reserve the slot inside a database transaction.
- Reject a second booking if capacity is already reached.
