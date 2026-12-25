# Lyra Official Website

Static-exported website for **Lyra** — a secure communications and collaboration platform for governments and enterprises.

Built with **Next.js 15 (App Router)**, **React 19**, and **TypeScript**.

## Requirements

- Node.js `>= 20`
- pnpm `12.x` (managed via `packageManager` in `package.json`)

## Getting Started

```bash
# Install dependencies
pnpm install

# Start local development server (Turbopack)
pnpm dev

# Build static export (outputs to ./out)
pnpm build
```

Because `next.config.ts` enables `output: 'export'`, the production build outputs static files to `out/` that can be served by any static web server or CDN.

## Project Structure

```text
.
├── app/
│   ├── (page)/
│   │   ├── layout.tsx              # Root layout, global metadata, JSON-LD, shared styles
│   │   ├── page.tsx                # Homepage (/)
│   │   ├── not-found.tsx           # 404 page
│   │   ├── privacy-policy/page.tsx # Privacy Policy (/privacy-policy)
│   │   └── service-terms/page.tsx  # Service Terms (/service-terms)
│   ├── components/
│   │   ├── security-leaders.tsx    # Mobile geofence leader-line overlay for homepage
│   │   └── static-v6-page/         # Hydration-safe static HTML fragment renderer
│   ├── content/lyra-v6.0.6/        # Static HTML fragments and interaction scripts
│   ├── styles/
│   │   ├── v6-base.css             # Shared header, footer, typography, and layout styles
│   │   ├── v6-home.css             # Homepage section styles
│   │   └── v6-legal.css            # Legal page card styles
│   ├── utils/
│   │   ├── seo.ts                  # Shared canonical, OpenGraph, and Twitter metadata helper
│   │   └── static-page.ts          # Static HTML fragment reader and URL normalizer
│   └── icon.ico
├── public/
│   ├── lyra-v6.0.6/                # Versioned visual assets & Lucide icon license
│   ├── theme/global.css            # System font stack and base CSS reset
│   ├── robots.txt
│   └── sitemap.xml
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Third-Party Attributions

- Inline UI icons are adapted from [Lucide](https://lucide.dev/), licensed under the ISC License (see [`public/lyra-v6.0.6/lyrawork-homepage-v6-assets/LUCIDE-LICENSE.txt`](public/lyra-v6.0.6/lyrawork-homepage-v6-assets/LUCIDE-LICENSE.txt)).

## License

This project's source code is licensed under the [Apache License 2.0](LICENSE).

Per Section 6 of the Apache License 2.0, this license does not grant permission to use the `Lyra` trade names, trademarks, logos, or any third-party brand logos included in the visual assets.
