# Bitcoin Flagship

Web platform and digital hub for **Bitcoin Flagship** (`bitcoinflagship.com`) — connecting grassroots education, local commerce, energy, and culture across Randfontein and the West Rand through one curriculum, one platform, and one venue calendar [0.1.13].

## Ecosystem Overview

- **LEARN (`CENTRE = learn`):** Practical QCTO Layer 1 aligned training at AuB Labs (`House Randfontein`) covering Coding, Robotics, Droning, Mining + Electricity, Au Economics, and Financial Literacy [0.1.13].
- **EARN (`STREET = spend`):** Circular commerce across `B.A.S.E Systems Street`, neighborhood merchants, Sunsats solar mining, lodges, reserves, vouchers, and event ticketing [0.1.13].
- **ENJOY (`HOUSE = pitch`):** Tours, expos, documentary media, hospitality venues, and **Digital Billboards & Signage**—providing rotating ad inventory across project verticals and commercial sponsors to generate supplemental revenue [0.1.13].

## Application Features

- **Core Pages:** Home, About, Events, Community Wall, Blog, and Contact [0.1.13].
- **Community Wall:** Bitcoin-only user stories supporting live likes and Lightning sats tipping [0.1.13].
- **Lightning Tipping:** QR invoice modal and footer Lightning address backed by `mock`, `lnd`, or `btcpayserver` providers [0.1.13].
- **Gated Course Previews:** Unpublished lessons under `/learn/preview` are statically built and protected in production via HTTP Basic Auth (`PREVIEW_BASIC_AUTH_USER` / `PREVIEW_BASIC_AUTH_PASSWORD`) [0.1.13].

## Tech Stack & Content

- **Framework:** Next.js 13.5 (App Router), React 18, Tailwind CSS 3, shadcn/ui, Lucide icons, and `qrcode.react` [0.1.13].
- **Data Layer:** Static site content lives in `lib/data.ts`, course lessons in `lib/course-data.ts`, and brand logo in `public/logo.png` [0.1.13].
- **API Endpoints:** `POST /api/lightning/invoice` (bolt11 + QR), `POST /api/lightning/verify` (settlement check), and `POST /api/lightning/simulate` (mock testing) [0.1.13].

## Local Setup & Scripts

1. Install dependencies with `npm install` and copy `.env.example` to `.env.local` [0.1.13].
2. Configure `LIGHTNING_PROVIDER`, `NEXT_PUBLIC_LIGHTNING_ADDRESS`, `NEXT_PUBLIC_SITE_URL`, and optional `PREVIEW_BASIC_AUTH_*` credentials [0.1.13].
3. Run `npm run dev` for local development, `npm run build` / `npm run start` for production, and `npm run lint` or `npm run typecheck` for checks [0.1.13].

## Deployment

Hosted on **Vercel** (`vercel.json`, with `netlify.toml` fallback) for `bitcoinflagship.com` [0.1.13]. Point your registrar's `A` (`76.76.21.21`), `AAAA` (`2606:4700::6810:84e5`), and `www` `CNAME` (`vercel-dns.com`) records to Vercel, then verify via `/domain-setup` [0.1.13].

## Related Repositories

- **Bitcoin-Flagship-2026-EARN:** Merchant rails, vouchers, loyalty, and solar mining (`github.com/KeamoGodSun/Bitcoin-Flagship-2026-EARN`) [0.1.13].
- **bitcoin-flagship-south-africa-2026:** Regional South African roadmap (`github.com`) [0.1.13].
