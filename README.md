# Fourth of July Neighborhood Guide Landing Page

A lead magnet landing page for **The Carter Collective / Sold With Tara**, built
to capture sign-ups for the "Best Neighborhoods to Celebrate the Fourth" guide.

Built with React + Vite + Tailwind CSS. Fully client-side for now, ready to wire
into GoHighLevel (GHL) in Phase 2.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build
npm run preview  # preview the production build
```

Open the printed local URL (default `http://localhost:5173`).

## What it does

- **Hero, benefits, lead form, thank-you modal, and footer** in Tara's warm,
  direct voice.
- **Form fields:** Name, Email, Phone, Interest (Buyer / Seller / Just Exploring).
- **Live validation** with field-level errors. The submit button stays disabled
  until every field is valid, and shows a loading spinner while "sending."
- **Phone auto-formatting** to `(XXX) XXX-XXXX` as you type.
- **Interest-based preview** copy that updates when a visitor picks an option.
- **Thank-you modal** with a personalized greeting, download link, and SMS
  follow-up note, plus a success toast.
- **localStorage persistence** and a `console.log` of each captured lead for
  integration testing.

## Captured lead shape

Each submission is appended to the `tcc_fourth_of_july_leads` array in
`localStorage` and logged to the console:

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "(954) 123-4567",
  "interest": "Buyer",
  "submittedAt": "2026-06-30T14:30:00.000Z",
  "source": "fourth-of-july-landing-page"
}
```

## Brand

| Token        | Hex       |
| ------------ | --------- |
| Black (ink)  | `#000000` |
| Hot Pink     | `#FF0090` |
| Deep Green   | `#005943` |
| Aqua         | `#31E1CA` |

Defined as Tailwind theme colors in `tailwind.config.js`.

## Phase 2: GoHighLevel integration

The submission handler in `src/components/FourthOfJulyLanding.jsx` is the single
place to swap. Replace the `setTimeout` + `localStorage` block with a POST to the
GHL inbound webhook, then trigger email delivery and SMS automation from there.
UTM tracking can be read from the URL and added to the lead record at that point.
