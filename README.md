# Living Faith Church Iworoko — Winners Chapel

A premium, editorial multi-page church website for **Living Faith Church (Winners Chapel) Iworoko**, Ado Ekiti, Nigeria.

Built with **React + Vite + React Router + Lucide icons + plain CSS** (tokenized light/dark themes via `[data-theme]`).

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About |
| `/ministries` | Departments & Ministries |
| `/sermons`, `/sermons/:slug` | Sermons archive + YouTube message details |
| `/events`, `/events/:slug` | Events & programs + details |
| `/gallery` | Photo gallery with lightbox |
| `/testimonies` | Altar of Testimony |
| `/alumni` | Graduate & alumni ministry |
| `/give` | Giving & bank details |
| `/contact` | Contact, map & WhatsApp form |
| `*` | Branded 404 |

## Project Structure

```
src/
├── assets/
│   └── images/
│       ├── church/         (worship / community image)
│       ├── events/         (event banners)
│       └── leadership/     (Bishop Oyedepo, Pastor Micheal)
├── components/
│   ├── layout/            (Header, Footer, SiteLayout, PageHero, scroll & WhatsApp helpers)
│   └── ui/                (Modal, Lightbox, Countdown, Reveal, forms, SectionIntro)
├── data/
│   └── church.js          (single source of truth for all church content)
├── hooks/
│   └── usePageTitle.js
├── pages/                 (13 route pages)
└── styles/
    └── main.css           (tokenized light/dark design system)
```

## Content & Integrations

- All church content (services, events, giving, leadership, links) lives in **`src/data/church.js`** — update it there.
- WhatsApp: **+234 812 937 4001** — contact, department join, "I'm New" and testimony forms open WhatsApp with pre-filled messages.
- Sunday services: **7:30 AM & 9:30 AM** · Covenant Hour of Prayer: **Mon–Fri 5:30 AM** · Midweek: **Wed 5:30 PM**.
- Giving: Zenith Bank · Account **1014880673**.
- Gallery: 20 photos in `public/images/gallery/` served with a keyboard-accessible lightbox.

## Notes

- Forms intentionally deliver via WhatsApp (no backend required). Replace with a real backend or payment provider when available.
- The dark/light theme is applied before first paint (inline script in `index.html`) and persisted in `localStorage`.
- Deployment: Vercel (`vercel.json` provides SPA rewrites for client-side routes).


## Build

```bash
npm run build
```
