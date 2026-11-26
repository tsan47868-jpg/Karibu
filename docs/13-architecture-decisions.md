# 13. Decisions to settle before coding

These choices affect the architecture, the database, and deployment.

## 1. Which platforms launch first?

- Web + Android + iOS
- Web application first
- Mobile application first

## 2. Which backend?

- Node.js + NestJS (recommended)
- Node.js + Express
- Python + FastAPI

## 3. Database

- PostgreSQL + PostGIS (recommended)
- InsForge with PostgreSQL, if its production capabilities meet the requirements
- Firebase

## 4. Where to launch first?

- Kakuma (recommended pilot)
- All of Kenya
- East Africa

## 5. What can customers book in the MVP?

- Hotel rooms and clinic appointments (recommended)
- Hotel rooms first
- Clinic appointments first

## 6. How does provider verification work?

- Manual administrator approval first
- Automatic checks plus manual approval

## 7. Payment integration

- M-Pesa first
- M-Pesa + cards + cash
- Add payments after the MVP

## Final recommendation

1. **One identity system.** Customers, hotel owners, clinic owners, doctors, and staff have distinct identities and permissions, and share one authentication foundation.
2. **One shared platform, specialized booking engines.** Do not mix hotel room reservations with medical appointment scheduling.
3. **A database designed for growth.** PostgreSQL + PostGIS, proper indexing, transactions, backups, and controlled access from the beginning.

Build a platform that can support thousands of businesses and a large number of customers without rebuilding its foundation.

## Regulatory references

- [KMPDC — Health facility registration and licensing](https://kmpdc.go.ke/health-facilities/)
- [KMPDC — Licensed health facilities register](https://registers.kmpdc.go.ke/)
- [ODPC — Guidance on processing health data](https://www.odpc.go.ke/wp-content/uploads/2024/02/ODPC-Guidance-Note-on-Processing-of-Health-Data.pdf)
- [Digital Health Agency — Health facility registry](https://nshr-uat.sha.go.ke/faqs)

Once these decisions are settled, the next documents are a software requirements specification, a database ERD, an API architecture, and a production implementation blueprint.
