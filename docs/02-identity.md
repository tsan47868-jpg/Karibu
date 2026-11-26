# 2. How we identify hotels, clinics, hospitals, and customers

Identify people and businesses with a combination of **User ID**, **Provider ID**, **Business (branch) ID**, and **Verification ID**.

Do not identify a business only by its name. Two hotels can share a name, and one organization can operate several branches.

## A. Customer identification

Every customer receives a unique account ID at registration.

```
Customer
---------
Customer ID: CUS-100001
User ID: USR-001
Full name: John
Phone: +2547XXXXXXXX
Email: john@example.com
Role: CUSTOMER
Status: ACTIVE
```

Registration methods:

- Phone number and OTP
- Email and password
- Google sign-in (optional)
- WhatsApp notifications linked to the verified phone number

A customer has one account whether they book hotels or hospitals.

## B. Provider identification

A provider is a business account, not a normal customer account.

```
Provider
---------
Provider ID: PRV-100001
Business Name: Sunrise Medical Centre
Category: CLINIC
Owner User ID: USR-009
Verification: VERIFIED
Status: ACTIVE
```

```
Provider
---------
Provider ID: PRV-100002
Business Name: Kakuma Royal Hotel
Category: HOTEL
Owner User ID: USR-010
Verification: VERIFIED
Status: ACTIVE
```

The provider ID stays unique across categories.

## C. Business branch identification

Branches matter for hospitals and hotel chains.

```
Organization: Sunrise Hospital

Branch 1: Nairobi    Branch ID: BRN-001
Branch 2: Kakuma     Branch ID: BRN-002
Branch 3: Lodwar     Branch ID: BRN-003
```

Each branch can have its own:

- Location and map coordinates
- Opening hours
- Doctors and services
- Rooms or appointment slots
- Staff members
- Availability

The organization owns the branches. Bookings belong to a particular branch.

## D. Verification identification

Every business has a verification record.

```
Verification
------------
Verification ID: VER-0001
Provider ID: PRV-100001
Document Type: Operating Licence
Document Reference: LIC-XXXX
Submitted At: DATE
Reviewed By: ADMIN-001
Status: APPROVED
```

Verification statuses:

| Status | Meaning |
| --- | --- |
| PENDING | Documents submitted |
| UNDER_REVIEW | Administrator is checking |
| VERIFIED | Approved |
| REJECTED | Documents rejected |
| SUSPENDED | Previously approved, now disabled |

A provider must not appear as a verified clinic or hospital until the required checks are completed.
