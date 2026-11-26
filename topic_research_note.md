# **Production Breakdown: Nearby Places Booking Platform**

Your project has the potential to become more than a hotel booking application. I would develop it as a **multi-provider location and booking platform** where customers can discover, verify, and book hotels, clinics, and hospitals from one application.

The important thing is to build it as a platform that can grow. We should not create three separate applications or three separate databases.

I have reviewed your concept note, *Nearby Places Booking App: Adding Clinics and Hospitals to a Hotel App*.

The document establishes the following foundation:

- Two main account types: customers and providers.
- Providers can register their businesses, set locations, opening hours, and upload photos.
- Customers discover nearby places using a map or list.
- Hotels offer rooms for date ranges.
- Clinics and hospitals offer appointments with doctors or services.
- A shared booking system handles confirmations and reminders.
- M-Pesa handles payments.
- Clinics must be verified, and health-related information must be protected.

My recommendation is to build **one platform with multiple provider categories and specialized booking systems**.

# **1. How the platform should work**

Think of the application as three connected systems.

# **Nearby Places**

Main platform

One application · One identity system · Shared database

**Hotels**

Rooms and reservations

**Clinics**

Doctors and appointments

**Hospitals**

Departments and services

**Shared platform services**

Authentication · Verification · Search · Bookings · Payments · Notifications

**Customers and platform administrators**

Customer application · Provider dashboard · Admin dashboard

The benefit is that if you later introduce pharmacies, restaurants, or other services, you can add another category without rebuilding the whole platform.

# **2. How do we identify hotels, clinics, hospitals, and customers?**

This is one of the most important architectural decisions.

I recommend using a combination of **User ID, Provider ID, Business ID, and Verification ID**.

Do not identify a business only by its name. Two different hotels can have the same name, and a single organization may operate multiple branches.

## **A. Customer identification**

Every customer receives a unique account ID when registering.

For example:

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

Recommended registration methods:

- Phone number and OTP.
- Email and password.
- Google sign-in (optional).
- WhatsApp notifications linked to the verified phone number.

A customer should have one account even if they book hotels and hospitals.

## **B. Provider identification**

A provider is a business account, not simply a normal customer account.

For example:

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

Another example:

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

The provider ID remains unique regardless of business category.

## **C. Business branch identification**

This is particularly important for hospitals and hotel chains.

Imagine a hospital has three branches:

```
Organization: Sunrise Hospital

Branch 1: Nairobi
Branch ID: BRN-001

Branch 2: Kakuma
Branch ID: BRN-002

Branch 3: Lodwar
Branch ID: BRN-003
```

Each branch can have its own:

- Location and map coordinates.
- Opening hours.
- Doctors and services.
- Rooms or appointment slots.
- Staff members.
- Availability.

The organization owns the branches, but bookings belong to a particular branch.

## **D. Verification identification**

Every business should have a verification record.

For example:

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

The system should distinguish between:

- PENDING: documents submitted.
- UNDER_REVIEW: administrator checking.
- VERIFIED: approved.
- REJECTED: documents rejected.
- SUSPENDED: previously approved but disabled.



Important

&#x20;A provider should not appear as a verified clinic or hospital until the required checks are completed.



# **3. How do we verify that a business is real?**

We need two different verification processes: one for hospitality businesses and another for healthcare facilities.

### **Hotels**

For a hotel, collect:

| Information                       | Purpose                             |
| --------------------------------- | ----------------------------------- |
| Business registration             | Identify the business owner         |
| Business name                     | Confirm its registered identity     |
| Physical location                 | Confirm where it operates           |
| County business permit            | Check local operating authorization |
| Tourism licence, where applicable | Verify relevant tourism licensing   |
| Owner/manager identification      | Establish account ownership         |
| Phone number                      | Confirm contact ownership           |
| Location photos                   | Help verify the premises            |

The administrator reviews the information before approving the listing.

### **Clinics and hospitals**

Healthcare verification needs stricter requirements.

I recommend checking:

1. KMPDC facility registration number and current licence.
2. Facility name and registered address.
3. Facility classification and permitted services.
4. Facility administrator or authorized representative.
5. Medical personnel credentials where relevant.
6. Current licence expiry date.

Kenya's KMPDC provides a facility registration and licensing process and a public register for checking health facilities.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://kmpdc.go.ke\&sz=32)

Kenya Medical Practitioners and Dentists Council+2



There is also an important distinction: verifying a hospital does not automatically verify every doctor working there. Doctors need their own professional registration and licensing checks.

**My recommendation:** Keep a separate verification record for the organization, each branch, and individual medical professionals.

This makes it possible to suspend an expired facility licence without deleting its history or affecting unrelated hotel accounts.

# **4. Database architecture — how to organize the data**



Recommended

&#x20;PostgreSQL + PostGIS



I recommend PostgreSQL instead of building the entire platform around a document database.

Why?

- Hotels have rooms and reservations.
- Clinics have doctors and appointment schedules.
- Customers have bookings and payments.
- Providers can have multiple branches.
- Bookings involve transactions and relationships.
- Location searches require geographical indexing.

PostgreSQL handles relational data and transactions very well. PostGIS adds geographical search capabilities.

## **A. Proposed database structure**

Here is the structure I would use.

**1. Identity and access**

`users`

`roles`

`user_roles`

`customer_profiles`

`provider_members`

**2. Business and locations**

`organizations`

`providers`

`branches`

`provider_documents`

`verifications`

`opening_hours`

**3. Hotels**

`hotel_rooms`

`room_types`

`room_availability`

`room_prices`

**4. Healthcare**

`departments`

`doctors`

`doctor_credentials`

`services`

`appointment_slots`

**5. Booking and payments**

`bookings`

`booking_items`

`payments`

`payment_transactions`

`booking_status_history`

**6. Platform services**

`reviews`

`notifications`

`favorites`

`audit_logs`

`support_tickets`

## **B. How the database relationships work**

This is the important part: one organization can own several branches, and every branch can offer different services.

\#chatgpt-mermaid-\_r_15f\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_15f\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_15f\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_15f\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_15f\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15f\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_15f\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_15f\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_15f\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_15f\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_15f\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_15f\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15f\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15f\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_15f\_ p{margin:0;}#chatgpt-mermaid-\_r_15f\_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_15f\_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_15f\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_15f\_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_15f\_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_15f\_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_15f\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15f\_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-\_r_15f\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15f\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_15f\_ .node rect,#chatgpt-mermaid-\_r_15f\_ .node circle,#chatgpt-mermaid-\_r_15f\_ .node ellipse,#chatgpt-mermaid-\_r_15f\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_15f\_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_15f\_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-\_r_15f\_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_15f\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_15f\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_15f\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_15f\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_15f\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15f\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_15f\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15f\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}USERSPROVIDER_MEMBERSCUSTOMER_PROFILESORGANIZATIONSPROVIDERSBRANCHESPROVIDER_DOCUMENTSHOTEL_ROOMSDOCTORSSERVICESROOM_AVAILABILITYAPPOINTMENT_SLOTSBOOKINGSPAYMENTSVERIFICATIONSmanageshasownsoperateshasoffersemploysprovideshashasmakesreceiveshasundergoes

One design decision: use a shared booking table, but keep hotel and healthcare-specific booking information in separate detail tables.

For example:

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

Hotel-specific details:

```
hotel_booking_details
---------------------
booking_id
room_id
check_in
check_out
guest_count
```

Healthcare-specific details:

```
clinic_booking_details
----------------------
booking_id
doctor_id
service_id
appointment_slot_id
appointment_date
```

This allows the platform to share booking, payment, cancellation, and notification functionality without mixing the two booking processes.

## **C. How to prevent double bookings**

This is a major production requirement.

Imagine two customers try to reserve the same hotel room for the same dates.

The system must not allow both reservations to succeed.

For hotels:

- Check room availability.
- Lock or atomically reserve the inventory.
- Confirm that no overlapping reservation exists.
- Create a temporary hold when payment is pending.
- Confirm the booking when the payment process succeeds.
- Release expired holds automatically.

For clinics:

- Every appointment slot should have a capacity.
- A slot should not exceed its available capacity.
- Reserve the slot inside a database transaction.
- Reject a second booking if the capacity is already reached.

Do not rely on frontend JavaScript to prevent duplicate bookings. Enforce availability inside the backend and database.

# **5. How do we identify nearby hotels and hospitals?**

This requires geographical identification.

Each branch needs coordinates.

For example:

```
Branch
------
Branch ID: BRN-001
Name: Sunrise Medical Centre
Latitude: -1.2921
Longitude: 36.8219
City: Nairobi
Country: Kenya
```

When a customer opens the application, they can allow location access.

The backend receives their coordinates and searches for nearby branches.

Example:

```
Customer location
        |
        v
Backend receives coordinates
        |
        v
PostGIS geographical search
        |
        v
Filter by category and availability
        |
        v
Return nearby providers
```

You should support filters such as:

- Within 2 km.
- Within 5 km.
- Within 10 km.
- Open now.
- Hotels.
- Clinics.
- Hospitals.
- Emergency facilities.
- Available appointments.

Use PostGIS spatial indexes instead of calculating distances across every database record.

For the customer interface, I would use a map and list view together.

[Maps & Hotel Location Tracker Mobile App UX/UI Design by Kunal Goyal on Dribbble](https://images.openai.com/static-rsc-4/N74z8Sq-PvryuqTa4-jOmI_XglmL6yiZdSlCxqVYx3Uz9KoZxNWskgimwurQhJvw0keQnp6X5xJi5Gx8rhI4WHWMGW-lFAwscxaslgdxMBwzCLnX4ZY1ZJh47mNO4bG7kR3jQOyE8CjWbiqw5So-Xj0jq7LO3IHrmN3KQaF2wLc?purpose=inline)

[The health of Egypt 'Sahet Misr' App Redesign by Osama Dawood on Dribbble](https://images.openai.com/static-rsc-4/-YHXpT9qJTi_rLPih09nAL8cl2K5_EFY12bPPGwsvnLnY_v_kDstK-C_1aBm4P-x7XYuhWCiEZKmj4TjtolyC3e5Da6-ha_6Krm65Tz5vaIy3a7K5MHHzOtECnRfGXhNArFPGlpWB_Bm_KczqdTp_yS6H1uIgoJxW4N6022mbYM?purpose=inline)

[Doctor Booking App Design – Medical App UI UX Design by Musemind Mobile for Musemind on Dribbble](https://images.openai.com/static-rsc-4/NeWIg1mrOk7X6GtYWgyIXix7Vcd3LMMgTXJB55ypTqpeH65LN_Ab4TNs2IDbj-lEZy4c_qEd31NF2X38aHkKZqb6vRQK_q4urwQn4H_QajOuw4Dp54CrrHFYYwVnnOe5k1c44TwXPw5rutkfONLmyuw4rdnwA0Artt8Cl_7I9FY?purpose=inline)

14

# **6. How do we scale the database when users increase?**

We should plan for growth without building an unnecessarily expensive infrastructure on day one.

Here is the architecture I recommend.

## **Phase 1 — MVP (0–1,000 users)**

Start here

- One PostgreSQL database.
- PostGIS extension.
- One backend application.
- Cloud object storage for photos and documents.
- Authentication service.
- Database backups.
- Basic monitoring.
- Database indexes.

At this stage, a modular monolithic backend is sufficient.

## **Phase 2 — Growth (1,000–50,000 users)**

Introduce:

- Redis for caching.
- Background job processing.
- Queue-based notifications.
- Database connection pooling.
- CDN for images.
- Search optimization.
- Read replicas when read traffic requires them.
- Rate limiting and abuse prevention.

Example:

**Web application / Mobile application**

**API backend**

**Redis**

Cache and temporary data

**Job queue**

Notifications and tasks

**PostgreSQL + PostGIS**

Main source of truth

**Object storage**

Photos and documents

**Read replica**

Additional read capacity

## **Phase 3 — Large-scale platform (50,000–1 million+ users)**

At this point, evaluate:

- Multiple backend instances behind a load balancer.
- Database read replicas.
- Partitioning large booking and transaction tables.
- Dedicated search infrastructure if PostgreSQL search is insufficient.
- Separate notification and payment workers.
- Database failover and disaster recovery.
- Automated scaling and monitoring.
- Regional infrastructure where needed.

**Important:** These are planning thresholds, not technical limits. A properly optimized PostgreSQL database can support substantial traffic. Actual scaling depends on concurrent users, booking volume, query complexity, and workload.

Do not start with microservices. Start with a well-organized modular backend and separate services only when there is a measurable reason.

# **7. How should the customer, hotel, and clinic accounts work?**

I recommend three interfaces connected to the same backend.

[Hotel Booking Mobile App UIUX Design | Figma | App Design - Insightlancer - Medium](https://images.openai.com/static-rsc-4/OQgBdv5s89TI-YLKMoYbElI_N7B3gshpEGPu-jMoMx-uwW0T7XHXYdNwTZNKNUBncPDMzMnuR74AHRi4hzxVgIj7RK8-30Zac6lGWuDeCJ5zX7IKmSGWJV7uXiBHpZbACMtmSTfsskBaYyxctmmbb4fYUdFQisk2sbY0KphpuUY?purpose=inline)

**A. Customer application**

Customers can:

- Register and log in.
- Find nearby hotels and healthcare facilities.
- Compare prices and services.
- View verified provider profiles.
- Make and manage bookings.
- Pay using supported payment methods.
- Receive booking reminders.
- Rate and review completed bookings.

[Live Green Hotel Booking Dashboard by MD Shihab on Dribbble](https://images.openai.com/static-rsc-4/w59BD8iWqZ59Oc8Fv4e_BQxf-QLd8WswvWEJTrbXWotjcQWYLXHZu0drfVsAoaUDvP9FpcUVPq0bQ7o_N6Z6FL4NQxQYj26_E0_mS33YJVC2GovpkX9uHfi4JoKqoX7SvIFV_dGnN6CH-NXs0Jnt9SraNOfcmcYlzkHLJYQ9HtA?purpose=inline)

**B. Provider dashboard**

Hotels can:

- Manage rooms and prices.
- Update room availability.
- Confirm or reject reservations.
- Manage staff and branches.
- View revenue and bookings.

Clinics can:

- Manage departments and services.
- Add doctors and their credentials.
- Set appointment schedules.
- Manage appointment capacity.
- Confirm or reject appointments.

[a sidebar of saas dashboard, with Home tab to show stats, candidates list section where user can request candidates verification, another tab to show requests in progress , and the last one for profile to update details,change password and add users in hierarchy | A shadcn/ui and v0 generation - v0](https://images.openai.com/static-rsc-4/zmlU53UVFXk4zYoON4uQxMKp8CwkN1rl5BEbxs78LGOoEui93uIDbgmt-q40Z7kWKN3wd18nVqHHPwWR5IsuzwR85Lds9cuMb9d45asyIHHC2c3sw9Oyp6u6kXbrPi43GugaGtYZN7KvXn9r8IRJU_Du4dh2HwbHKJbcrw1S5Hg?purpose=inline)

**C. Platform administration dashboard**

Administrators can:

- Verify businesses and documents.
- Approve or suspend providers.
- Manage customers and provider accounts.
- Investigate complaints.
- Monitor transactions.
- Manage categories and locations.
- View platform analytics.
- Track suspicious activity.

## **User permissions**

Do not make every provider an administrator.

Use role-based access control (RBAC).

| Role                 | Permissions                      |
| -------------------- | -------------------------------- |
| Customer             | Search, book, pay, review        |
| Organization owner   | Manage organization and branches |
| Branch manager       | Manage one branch                |
| Hotel receptionist   | Manage hotel reservations        |
| Clinic administrator | Manage clinic operations         |
| Doctor               | View assigned appointments       |
| Platform admin       | Verify and manage platform       |
| Super admin          | Manage all platform settings     |

One user may have multiple roles. For example, someone can own a hotel and also have a personal customer account.

The backend must check permissions on every protected operation, not just hide buttons in the interface.

# **8. Booking and payment architecture**

We should have one booking engine with two specialized workflows.

**Hotel booking workflow**

1. Customer selects hotel.
2. Chooses room type and dates.
3. System checks availability and price.
4. System creates temporary reservation hold.
5. Customer pays deposit or full amount.
6. Payment is verified and booking confirmed.
7. Hotel receives notification.

**Clinic booking workflow**

1. Customer selects a clinic or hospital.
2. Chooses department, doctor, or service.
3. Views available appointment times.
4. Selects an appointment slot.
5. System reserves the slot.
6. Customer confirms booking and pays if applicable.
7. Clinic receives appointment notification.

## **M-Pesa integration**

For Kenya, I would integrate M-Pesa using the official Daraja API.

Payment flow:

```
Customer clicks Pay
        |
        v
Backend creates payment record
        |
        v
M-Pesa STK Push
        |
        v
Customer enters PIN
        |
        v
M-Pesa sends callback
        |
        v
Backend verifies callback
        |
        v
Payment status = SUCCESS
        |
        v
Booking confirmed
```

Important production rules:

- Never trust a payment success message from the frontend.
- Verify callbacks on the backend.
- Use unique transaction references.
- Make payment processing idempotent.
- Maintain a payment ledger.
- Support refunds and payment reconciliation.
- Do not store customers' M-Pesa PINs.

Also, don't assume every clinic accepts SHA or that every service is covered. Verify facility empanelment and applicable coverage before displaying insurance as a payment option.

# **9. Security, privacy, and healthcare compliance**

This is where the project becomes more serious.

Hotels and clinics do not have the same data sensitivity.

For example, hotel bookings may contain guest names, contact details, and check-in dates.

Healthcare bookings may reveal someone's health status or the fact that they are seeking a particular medical service.

Kenya's Data Protection Act treats health data as sensitive personal data. The ODPC also provides specific guidance on processing health data.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.odpc.go.ke\&sz=32)

odpc.go.ke+1



I recommend these protections:

| Area           | Production requirement                     |
| -------------- | ------------------------------------------ |
| Authentication | Secure sessions and OTP verification       |
| Passwords      | Strong password hashing                    |
| Access         | Role-based permissions                     |
| Database       | Encryption at rest                         |
| Communication  | HTTPS/TLS                                  |
| Health data    | Strict access restrictions                 |
| Audit          | Record access to sensitive records         |
| Backups        | Encrypted automatic backups                |
| Documents      | Private storage and temporary access links |
| Privacy        | Consent, retention and deletion procedures |

**A particularly important decision:** Do not collect symptoms, medical history, or diagnosis information in the MVP.

For the booking system, collect only the information needed to arrange the appointment, such as the selected service, provider, date, and time.

Also, design the system with data-controller and data-processor responsibilities in mind, and obtain appropriate Kenyan legal and data-protection advice before production. ODPC registration requirements may apply to both healthcare and hospitality activities.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://odpc.go.ke\&sz=32)

odpc.go.ke+1



## **Emergency handling**

The emergency feature must not behave like an ordinary booking.

**Emergency assistance**

Critical

If someone needs urgent medical assistance:

- Display an emergency call option.
- Show nearby emergency-capable facilities.
- Display their location and contact details.
- Clearly show Kenya's emergency numbers: 999 and 112.
- Do not require registration, payment, or a booking before showing emergency information.

  A directory cannot guarantee emergency response or facility capacity. Display verified information and clearly explain its limitations.

# **10. Recommended technology stack**

For this project, I would choose the following architecture.

| Component          | Technology                                | Purpose                 |
| ------------------ | ----------------------------------------- | ----------------------- |
| Customer web app   | React + Vite                              | Customer interface      |
| Mobile app         | Expo + React Native                       | Android and iOS         |
| Provider dashboard | React + Vite                              | Business management     |
| Admin dashboard    | React + Vite                              | Platform management     |
| Backend            | Node.js + NestJS                          | APIs and business logic |
| Database           | PostgreSQL                                | Main database           |
| Location           | PostGIS                                   | Nearby search           |
| Cache              | Redis                                     | Fast repeated queries   |
| Authentication     | Managed Auth or secure custom integration | Account management      |
| File storage       | S3-compatible storage                     | Images and documents    |
| Maps               | Google Maps or Mapbox                     | Maps and geolocation    |
| Payments           | M-Pesa Daraja                             | Kenyan payments         |
| Notifications      | SMS, WhatsApp and push                    | Booking communication   |
| Hosting            | Managed cloud infrastructure              | Deployment and scaling  |

You don't need to purchase or configure all these services immediately. Some can be introduced as the application grows.

# **11. How do we take this into production?**

I would divide development into six stages.

1. **Stage 1 — Foundation and planning**
   - Finalize the database schema.
   - Define account types and permissions.
   - Design the hotel and clinic booking workflows.
   - Define business verification requirements.
   - Design the API architecture.

   Deliverable: Technical architecture
2. **Stage 2 — Identity and provider registration**
   - Customer registration and login.
   - Hotel registration.
   - Clinic and hospital registration.
   - Multiple branches per organization.
   - Document uploads.
   - Admin verification process.

   Deliverable: Working identity and provider system
3. **Stage 3 — Discovery and search**
   - Nearby location search.
   - Interactive maps.
   - Category filtering.
   - Open-now filtering.
   - Provider profiles.
   - Verified business indicators.

   Deliverable: Discovery application
4. **Stage 4 — Booking engine**
   - Hotel room availability.
   - Clinic appointment slots.
   - Booking confirmations.
   - Cancellation rules.
   - Payment integration.
   - SMS and WhatsApp reminders.

   Deliverable: Complete booking system
5. **Stage 5 — Testing and security**
   - Test concurrent bookings.
   - Test payment failures and duplicate callbacks.
   - Test permissions.
   - Test database backups and recovery.
   - Test mobile responsiveness.
   - Review privacy and healthcare compliance.

   Deliverable: Production-ready release candidate
6. **Stage 6 — Deployment and expansion**
   - Deploy customer and provider applications.
   - Configure production database.
   - Configure monitoring and alerts.
   - Onboard verified businesses.
   - Launch in a limited geographical area.
   - Collect feedback and improve.

   Deliverable: Live platform

# **12. My recommended MVP strategy**

The concept note leaves one decision open: hotels first with clinics in phase two, or both in the MVP.

I recommend including both in the MVP, but keeping their operations simple.

Start with Kakuma as the pilot location, then expand into Lodwar, Nairobi, and other locations.

**MVP feature priorities**

**Customer application**

Essential

- Registration and login
- Nearby map and list
- Hotels, clinics and hospitals
- Provider profiles
- Booking history

**Hotel functionality**

Essential

- Room listings
- Prices and availability
- Check-in/check-out
- Reservation management

**Healthcare functionality**

Essential

- Verified facility profiles
- Departments and services
- Doctor profiles
- Appointment scheduling
- Appointment confirmation

**Provider and admin dashboards**

Essential

- Business registration
- Document verification
- Booking management
- User management
- Basic analytics

**Advanced features**

Later

- Insurance integrations
- AI recommendations
- Advanced analytics
- Automated business verification
- Multi-country support
- Advanced hospital integrations

# **13. Important production decisions**

Before writing the code, I would like to settle these decisions because they affect the architecture, database and deployment.

**Let's finalize the architecture**

**1. Which platforms should we launch?**

Web + Android + iOS

Web application first

Mobile application first

**2. Which backend do you prefer?**

Node.js + NestJS (my recommendation)

Node.js + Express

Python + FastAPI

**3. Database**

PostgreSQL + PostGIS (recommended)

InsForge with PostgreSQL, if its production capabilities meet our requirements

Firebase

**4. Where should we launch first?**

Kakuma

All of Kenya

East Africa

**5. What should customers book in the MVP?**

Hotel rooms and clinic appointments

Hotel rooms first

Clinic appointments first

**6. How should provider verification work?**

Manual administrator approval first

Automatic checks + manual approval

**7. Payment integration**

M-Pesa first

M-Pesa + cards + cash options

Add payments after MVP

Submit architecture decisions&#x20;

## **14. Final recommendation**

There are three architectural principles I would not compromise on:

1. **One identity system:** Customers, hotel owners, clinic owners, doctors, and staff should have distinct identities and permissions, but share one authentication foundation.
2. **One shared platform, specialized booking engines:** Do not mix hotel room reservations with medical appointment scheduling.
3. **A database designed for growth:** PostgreSQL + PostGIS, proper indexing, transactions, backups, and controlled access from the beginning.

The most important thing is to build a platform that can eventually support thousands of businesses and a large number of customers without needing to rebuild its foundation.

### **Useful Kenyan regulatory references**

- [KMPDC — Health facility registration and licensing](https://kmpdc.go.ke/health-facilities/?utm_source=chatgpt.com)
- [KMPDC — Licensed health facilities register](https://registers.kmpdc.go.ke/?utm_source=chatgpt.com)
- [ODPC — Guidance on processing health data](https://www.odpc.go.ke/wp-content/uploads/2024/02/ODPC-Guidance-Note-on-Processing-of-Health-Data.pdf?utm_source=chatgpt.com)
- [Digital Health Agency — Health facility registry](https://nshr-uat.sha.go.ke/faqs?utm_source=chatgpt.com)

My next recommended step is to turn these decisions into a complete **Software Requirements Specification (SRS), database ERD, API architecture, and production implementation blueprint** before we start coding.


Here is a system diagram showing the differences between the **Hotel Booking System** and the **Clinic/Hospital Booking System**, including what they share and how each operates.

# **Hotel vs Clinic — System Architecture**

\#chatgpt-mermaid-\_r_1sl\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1sl\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1sl\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1sl\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1sl\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1sl\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1sl\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1sl\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1sl\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1sl\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1sl\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1sl\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1sl\_ p{margin:0;}#chatgpt-mermaid-\_r_1sl\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1sl\_ .label text,#chatgpt-mermaid-\_r_1sl\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ .node rect,#chatgpt-mermaid-\_r_1sl\_ .node circle,#chatgpt-mermaid-\_r_1sl\_ .node ellipse,#chatgpt-mermaid-\_r_1sl\_ .node polygon,#chatgpt-mermaid-\_r_1sl\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .rough-node .label text,#chatgpt-mermaid-\_r_1sl\_ .node .label text,#chatgpt-mermaid-\_r_1sl\_ .image-shape .label,#chatgpt-mermaid-\_r_1sl\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1sl\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .rough-node .label,#chatgpt-mermaid-\_r_1sl\_ .node .label,#chatgpt-mermaid-\_r_1sl\_ .image-shape .label,#chatgpt-mermaid-\_r_1sl\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1sl\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1sl\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1sl\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1sl\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_1sl\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_1sl\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1sl\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1sl\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_1sl\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1sl\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1sl\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1sl\_ .icon-shape,#chatgpt-mermaid-\_r_1sl\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_1sl\_ .icon-shape p,#chatgpt-mermaid-\_r_1sl\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_1sl\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1sl\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1sl\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1sl\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1sl\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1sl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1sl\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1sl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1sl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1sl\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1sl\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1sl\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_1sl\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_1sl\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1sl\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1sl\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .node rect,#chatgpt-mermaid-\_r_1sl\_ .node circle,#chatgpt-mermaid-\_r_1sl\_ .node ellipse,#chatgpt-mermaid-\_r_1sl\_ .node polygon,#chatgpt-mermaid-\_r_1sl\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1sl\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1sl\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1sl\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1sl\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1sl\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}NEARBY PLACES PLATFORMCUSTOMER APPLICATIONSEARCH & DISCOVERYSELECT CATEGORYHOTEL BOOKING SYSTEMCLINIC / HOSPITAL BOOKINGSYSTEMSelect HotelChoose Room TypeCheck-in & Check-out DatesCheck Room AvailabilityCalculate Room PriceReserve RoomSelect Clinic / HospitalChoose DepartmentSelect Doctor or ServiceChoose Appointment Date &TimeCheck Available SlotsReserve AppointmentSHARED BOOKING SERVICESPayment / M-PesaBooking ConfirmationSMS / WhatsApp NotificationCustomer Booking History

# **1. Main differences**

[Grand Hyatt Kuwait — Tracie Cheng Paintings](https://images.openai.com/static-rsc-4/m6t5qmKsudhxvOlZUEaOGYjWQ8T2uPA_JC2tqzq4WuPpbMODaVUNLx-ai7FMDd4LjfMkREO6JA_020BLmUDXdTQUQ3v3F8jlhdl2Ar2cuzJwgmgzI_sEAiWKdS7Y6G7F5hHwIZwVC5byYgJH4k7g49wmtQ6wgRMWi3BIEYExPYo?purpose=inline)

**HOTEL**

Room reservation

- Rooms
- Check-in dates
- Check-out dates
- Nightly prices
- Number of guests
- Room availability
- Amenities

[Wellness MD Care PLLC | Dr. Nandana Mapakshi, MD - Primary Care & Nephrology | McKinney, TX](https://images.openai.com/static-rsc-4/BKktf-GweFkpkHAF4NponBuyl4_GLe1MFfcetdH5MMoA9FvWvPkZA5TNH2XJKlLgzlDHRHJN_7DRivSUyH8OtJ2iJwyB3kWJZu7w462lJ4SOduSlF54IyN6iWEKMq8TvKzZdA_E5KTPJ5RCoRCmmtIKWkIXEA9Ovos5HCm31oWE?purpose=inline)

**CLINIC / HOSPITAL**

Appointment reservation

- Departments
- Doctors
- Medical services
- Appointment dates
- Appointment times
- Consultation fees
- Available slots

# **2. Database differences**

| Database component | Hotel             | Clinic                       |
| ------------------ | ----------------- | ---------------------------- |
| Main resource      | Rooms             | Doctors/services             |
| Availability       | Room inventory    | Appointment slots            |
| Pricing            | Per night         | Per consultation/service     |
| Scheduling         | Date range        | Specific time                |
| Staff              | Receptionists     | Doctors and medical staff    |
| Extra information  | Amenities         | Departments                  |
| Booking details    | Check-in/out      | Appointment time             |
| Verification       | Business licences | Healthcare facility licences |

# **3. What they share**

\#chatgpt-mermaid-\_r_1su\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_1su\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1su\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_1su\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_1su\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_1su\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_1su\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_1su\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_1su\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_1su\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1su\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1su\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_1su\_ p{margin:0;}#chatgpt-mermaid-\_r_1su\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_1su\_ .label text,#chatgpt-mermaid-\_r_1su\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ .node rect,#chatgpt-mermaid-\_r_1su\_ .node circle,#chatgpt-mermaid-\_r_1su\_ .node ellipse,#chatgpt-mermaid-\_r_1su\_ .node polygon,#chatgpt-mermaid-\_r_1su\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .rough-node .label text,#chatgpt-mermaid-\_r_1su\_ .node .label text,#chatgpt-mermaid-\_r_1su\_ .image-shape .label,#chatgpt-mermaid-\_r_1su\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_1su\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .rough-node .label,#chatgpt-mermaid-\_r_1su\_ .node .label,#chatgpt-mermaid-\_r_1su\_ .image-shape .label,#chatgpt-mermaid-\_r_1su\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_1su\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_1su\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1su\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1su\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_1su\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_1su\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1su\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1su\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_1su\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_1su\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_1su\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_1su\_ .icon-shape,#chatgpt-mermaid-\_r_1su\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_1su\_ .icon-shape p,#chatgpt-mermaid-\_r_1su\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_1su\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_1su\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_1su\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_1su\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_1su\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_1su\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_1su\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_1su\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_1su\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1su\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_1su\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_1su\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_1su\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_1su\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_1su\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_1su\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .node rect,#chatgpt-mermaid-\_r_1su\_ .node circle,#chatgpt-mermaid-\_r_1su\_ .node ellipse,#chatgpt-mermaid-\_r_1su\_ .node polygon,#chatgpt-mermaid-\_r_1su\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_1su\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_1su\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_1su\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_1su\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_1su\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}SHARED PLATFORM DATABASEUSER MANAGEMENTPROVIDER MANAGEMENTLOCATION MANAGEMENTBOOKING MANAGEMENTPAYMENT MANAGEMENTNOTIFICATIONSREVIEWSCustomers / Staff / AdminsHotels / Clinics / HospitalsCoordinates / Addresses /BranchesHotel Bookings / ClinicAppointmentsM-Pesa / Transaction RecordsSMS / WhatsApp / PushCustomer Feedback

# **4. The most important architectural decision**

**One platform, two different booking engines.**

**Hotel Engine**

`hotel_rooms`

`room_availability`

`hotel_booking_details`

**Clinic Engine**

`doctors`

`services`

`appointment_slots`

`clinic_booking_details`

**Shared tables**

`users` · `providers` · `branches` · `bookings` · `payments` · `notifications`

This is the architecture I recommend implementing. It keeps the hotel and healthcare operations independent while allowing both to use the same customer accounts, location search, payment infrastructure, and booking management system.


## Health-focused palette for **Karibu**

| Role | Color | Hex |
|---|---|---|
| Primary (care, calm) | Medical blue | `#0A6EBD` |
| Secondary (healthy, "open now") | Healing green | `#1FA97A` |
| Light tint (cards, sections) | Mint white | `#E8F6F1` |
| Accent (buttons, "Book now") | Warm amber | `#F5A524` |
| Emergency (only the emergency button) | Medical red | `#D7263D` |
| Background | Clean white | `#FAFCFD` |
| Text | Slate | `#1E293B` |

**Why these work for health**
- Blue and green are the standard colors of care and trust, so clinics look credible at a glance.
- Mint and white keep the screens clean and calm, which is what people want when they are unwell.
- Amber gives the booking button warmth and makes it easy to spot.

**How to use them**
- Clinics and hospitals get blue tags, and hotels get amber tags.
- Green marks "open now" and confirmed bookings.
- Red is only for emergencies, with an icon and label so it is clear for color-blind users too.


## Name: Karibu


![alt text](image.png)
