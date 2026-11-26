# 7. How customer, hotel, and clinic accounts work

Three interfaces share one backend.

## A. Customer application

Customers can:

- Register and log in
- Find nearby hotels and healthcare facilities
- Compare prices and services
- View verified provider profiles
- Make and manage bookings
- Pay using supported payment methods
- Receive booking reminders
- Rate and review completed bookings

## B. Provider dashboard

Hotels can:

- Manage rooms and prices
- Update room availability
- Confirm or reject reservations
- Manage staff and branches
- View revenue and bookings

Clinics can:

- Manage departments and services
- Add doctors and their credentials
- Set appointment schedules
- Manage appointment capacity
- Confirm or reject appointments

## C. Platform administration dashboard

Administrators can:

- Verify businesses and documents
- Approve or suspend providers
- Manage customers and provider accounts
- Investigate complaints
- Monitor transactions
- Manage categories and locations
- View platform analytics
- Track suspicious activity

## User permissions

Use role-based access control. A provider is not automatically an administrator.

| Role | Permissions |
| --- | --- |
| Customer | Search, book, pay, review |
| Organization owner | Manage organization and branches |
| Branch manager | Manage one branch |
| Hotel receptionist | Manage hotel reservations |
| Clinic administrator | Manage clinic operations |
| Doctor | View assigned appointments |
| Platform admin | Verify and manage the platform |
| Super admin | Manage all platform settings |

One user may hold several roles. Someone can own a hotel and also keep a personal customer account.

The backend checks permissions on every protected operation. Hiding a button in the interface is not enough.
