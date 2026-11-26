# Karibu — Nearby Places Booking Platform

Source: `topic_research_note.md`

Karibu is one platform where customers discover, verify, and book hotels, clinics, and hospitals. It is not three separate applications or three separate databases.

One application, one identity system, one shared database. Hotels, clinics, and hospitals are categories with their own booking engines.

## Documents

| File | Topic |
| --- | --- |
| [01-platform-overview.md](01-platform-overview.md) | How the platform is structured |
| [02-identity.md](02-identity.md) | Customers, providers, branches, and verification IDs |
| [03-verification.md](03-verification.md) | How hotels and healthcare facilities are verified |
| [04-database-architecture.md](04-database-architecture.md) | PostgreSQL + PostGIS schema and relationships |
| [05-nearby-search.md](05-nearby-search.md) | Finding nearby hotels, clinics, and hospitals |
| [06-scaling.md](06-scaling.md) | Growth phases from MVP to large scale |
| [07-accounts-and-permissions.md](07-accounts-and-permissions.md) | Customer, provider, and admin interfaces and roles |
| [08-booking-and-payments.md](08-booking-and-payments.md) | Hotel and clinic booking flows, and M-Pesa |
| [09-security-privacy-compliance.md](09-security-privacy-compliance.md) | Security, health data, and emergency handling |
| [10-technology-stack.md](10-technology-stack.md) | Recommended technologies |
| [11-production-roadmap.md](11-production-roadmap.md) | Six stages from planning to launch |
| [12-mvp-strategy.md](12-mvp-strategy.md) | What ships first, starting in Kakuma |
| [13-architecture-decisions.md](13-architecture-decisions.md) | Decisions to settle before coding |
| [14-hotel-vs-clinic.md](14-hotel-vs-clinic.md) | Shared platform, two booking engines |
| [15-brand.md](15-brand.md) | Name and color palette |
| [UI/README.md](UI/README.md) | Screen inventory, gap report, and how to open the mockups |

## Principles that do not change

1. **One identity system.** Customers, hotel owners, clinic owners, doctors, and staff have distinct identities and permissions, and share one authentication foundation.
2. **One shared platform, specialized booking engines.** Hotel room reservations stay separate from medical appointment scheduling.
3. **A database designed for growth.** PostgreSQL + PostGIS, indexing, transactions, backups, and controlled access from the start.

## UI mockups

The design reference lives in [`UI/`](UI/README.md):

- [`UI/Karibu App Mockup.html`](UI/Karibu%20App%20Mockup.html) is the original two-screen mockup, preserved unchanged.
- [`UI/Karibu Screens.html`](UI/Karibu%20Screens.html) is a gallery of 23 additional screens covering customer, provider and admin flows.
- [`UI/README.md`](UI/README.md) maps each screen to these documents and lists what was missing from the original mockup.

The mockups are static HTML and simulate payments, SMS and verification. They are a design reference, not a working application.

The database relationships diagram is in [`assets/database-relationships.png`](assets/database-relationships.png) and is referenced from [04-database-architecture.md](04-database-architecture.md). It is a starting diagram, not a migration-ready schema.

Next recommended deliverables, once the decisions in [13-architecture-decisions.md](13-architecture-decisions.md) are settled: a software requirements specification, a normalized ERD with keys and constraints, an API architecture, and a production implementation blueprint.
