# 10. Recommended technology stack

| Component | Technology | Purpose |
| --- | --- | --- |
| Customer web app | React + Vite | Customer interface |
| Mobile app | Expo + React Native | Android and iOS |
| Provider dashboard | React + Vite | Business management |
| Admin dashboard | React + Vite | Platform management |
| Backend | Node.js + NestJS | APIs and business logic |
| Database | PostgreSQL | Main database |
| Location | PostGIS | Nearby search |
| Cache | Redis | Fast repeated queries |
| Authentication | Managed auth, or a secure custom integration | Account management |
| File storage | S3-compatible storage | Images and documents |
| Maps | Google Maps or Mapbox | Maps and geolocation |
| Payments | M-Pesa Daraja | Kenyan payments |
| Notifications | SMS, WhatsApp, and push | Booking communication |
| Hosting | Managed cloud infrastructure | Deployment and scaling |

Not every service has to be purchased on day one. Introduce pieces as the application grows.
