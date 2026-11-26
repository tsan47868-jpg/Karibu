# Brand — Karibu

The product name is **Karibu**.

## Logo

The source note refers to a logo image. The file `image.png` in this folder is **not a logo** — it is the database relationships diagram. It has been copied to [`assets/database-relationships.png`](assets/database-relationships.png) and is referenced from [04-database-architecture.md](04-database-architecture.md).

A logo has not been supplied. The mockups use a simple monogram: a white plus on a deep-forest-to-mint gradient tile. Replace it with the final logo when one exists; do not treat the monogram as a finished brand asset.

## Implemented palette: green glass

The two original mockup screens and every screen in [`UI/screens/`](UI/screens/) use a green-glass palette. This is the implemented UI palette and should be treated as the visual source of truth for the mockups.

| Role | Color | Hex |
| --- | --- | --- |
| Ink / primary text | Deep forest | `#0B3B2E` |
| Primary action | Forest green | `#0F4A38` |
| Accent / active | Mint green | `#2FCB8C` |
| Highlight | Bright mint | `#5BE3A8` |
| Soft mint | Pale mint | `#E8F8F0` |
| Body text | Muted forest | `#3F5E53` |
| Emergency | Medical red | `#B42318` |
| Hotel category | Warm amber | `#F5A524` |
| Hospital category | Medical blue | `#0A6EBD` |
| Background | Warm off-white (gallery) | `#F5F4EF` |

The phone background is a mint gradient (`#E4F7EC → #CFEFDD → #E8F8F0`). Cards are translucent white glass with a light border and soft forest-tinted shadow. The display face is **Space Grotesk**; body text is **Inter**. Both are bundled with the screens in `UI/screens/fonts/`.

## Documented brand palette

The original brand note proposed a health-focused blue and amber palette. It is kept here as the documented palette, not as the implemented mockup palette.

| Role | Color | Hex |
| --- | --- | --- |
| Primary (care, calm) | Medical blue | `#0A6EBD` |
| Secondary (healthy, open now) | Healing green | `#1FA97A` |
| Light tint (cards, sections) | Mint white | `#E8F6F1` |
| Accent (buttons, Book now) | Warm amber | `#F5A524` |
| Emergency (emergency button only) | Medical red | `#D7263D` |
| Background | Clean white | `#FAFCFD` |
| Text | Slate | `#1E293B` |

## How the two palettes relate

- The **green-glass palette** is what the mockups implement. Deep forest carries structure and primary actions; mint marks open, confirmed and active states.
- The **documented palette** survives as a category and semantic layer:
  - Hotels use amber tags.
  - Clinics use green tags.
  - Hospitals use blue tags.
  - Emergency uses red, always with an icon and a label.
- Red is reserved for emergencies and destructive states. Do not use it for ordinary alerts.
- Green means open, available, confirmed or verified. Do not use it for payment failure or cancellation.
- Blue is the hospital category colour in the mockups. It is not the primary action colour.

If the product later moves to the blue/amber palette, update the shared tokens in `UI/screens/karibu.css` first, then the screens. Do not mix the two palettes ad hoc.

## Voice and tone

- Calm, direct and specific. Say what will happen and when.
- Never promise emergency response, medical outcomes or room availability that the platform cannot guarantee.
- Use “verified” only for the checks the platform actually performs: identity, business registration, facility licence and doctor licence.
- Keep prices and fees explicit before payment. Show what is paid now and what is paid later.
