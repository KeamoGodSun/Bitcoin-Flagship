Bitcoin Flagship

Web platform and community portal for Bitcoin Flagship (bitcoinflagship.com), connecting grassroots education, local spending, energy, and culture across Randfontein and the West Rand.

Ecosystem Architecture

• LEARN (CENTRE = learn): Practical QCTO Layer 1 youth training at AuB Labs (House Randfontein) across coding, robotics, drones, power/mining, and sound-money literacy.
• EARN (STREET = spend): Local circular commerce on B.A.S.E Systems Street alongside neighborhood merchants, Sunsats solar mining, hospitality venues, vouchers, and event tickets.
• ENJOY (HOUSE = pitch): Community tours, expos, documentary media, and Digital Billboards & Signage—providing rotating ad inventory across project verticals and commercial partners to generate extra revenue.

Application Features

• Public Pages & Community Wall: Home, About, Events, Blog, Contact, and a Bitcoin-only story wall with likes and Lightning sats tips.
• Lightning Tipping: QR invoice modal and footer Lightning address supporting mock, lnd, or btcpayserver backends.
• Gated Course Previews: Unpublished lessons under /learn/preview are statically built and protected in production with HTTP Basic Auth.

Stack & Data Structure

• Framework: Next.js 13.5 (App Router), React 18, Tailwind CSS 3, shadcn/ui, Lucide icons, and qrcode.react.
• Static Content: Site data sits in lib/data.ts, course lessons in lib/course-data.ts, and branding in public/logo.png.
• Lightning Endpoints: POST /api/lightning/invoice, POST /api/lightning/verify, and POST /api/lightning/simulate.

Setup & Deployment

1. Run npm install, copy .env.example to .env.local, and set your provider, site URL, Lightning address, and preview auth variables.
2. Use npm run dev locally, npm run build / npm run start for production, and npm run lint or npm run typecheck for validation.
3. Hosted on Cloudflare (bitcoinflagship.com) with DNS and custom domain routing managed in the Cloudflare dashboard; verify live status at /domain-setup.

Related Repositories

• Bitcoin-Flagship-2026-EARN: Local merchant rails, vouchers, loyalty, and solar mining.
• bitcoin-flagship-south-africa-2026: Regional South African roadmap anchored in Randfontein.
