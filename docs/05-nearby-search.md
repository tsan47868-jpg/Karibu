# 5. How we identify nearby hotels and hospitals

Each branch stores coordinates.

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

When a customer opens the app, they can allow location access. The backend receives their coordinates and searches for nearby branches.

```mermaid
flowchart TD
  A["Customer location"] --> B["Backend receives coordinates"]
  B --> C["PostGIS geographical search"]
  C --> D["Filter by category and availability"]
  D --> E["Return nearby providers"]
```

Filters to support:

- Within 2 km, 5 km, or 10 km
- Open now
- Hotels, clinics, hospitals
- Emergency facilities
- Available appointments

Use PostGIS spatial indexes. Do not calculate distance across every row.

The customer interface uses a map and a list together.
