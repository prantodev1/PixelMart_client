# PixelMart Client

Next.js App Router frontend for the PixelMart digital marketplace.

## Overview

- **Framework:** Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **Styling:** Tailwind CSS 4
- **Auth:** Better Auth client (email/password + Google OAuth), JWT bearer tokens
- **Payments:** Stripe Checkout via the PixelMart Express backend
- **API access:** All browser requests stay same-origin under `/api/*` and are rewritten to
  the Express backend using the `BACKEND_URL` environment variable.

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy `.env.example` to `.env.local` and configure:

   ```env
   BACKEND_URL=http://localhost:5000
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

3. Start the PixelMart Express server (`pixelmart-server`) on port 5000:

   ```bash
   # in pixelmart-server
   npm run dev
   ```

   Make sure the server has `CLIENT_URL=http://localhost:3000` and
   `BETTER_AUTH_URL=http://localhost:5000` set in its `.env`.

4. Start the client:

   ```bash
   npm run dev
   ```

5. Open http://localhost:3000.

## Production environment (Vercel)

```env
BACKEND_URL=https://<your-pixelmart-server-deployment>.vercel.app
NEXT_PUBLIC_APP_URL=https://<your-pixelmart-client-deployment>.vercel.app
```

The server's `CLIENT_URL` must match `NEXT_PUBLIC_APP_URL`, and its
`GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` (if used) must register
`${NEXT_PUBLIC_APP_URL}/api/auth/callback/google` as an authorized redirect URI.

## Scripts

```bash
npm run dev      # start development server
npm run lint     # run ESLint
npm test         # run Node test suite (tests/*.test.mjs)
npm run build    # production build
npm run start    # serve production build
```

## Project structure

- `src/app` — route pages (public marketplace, auth, buyer/seller/admin dashboards)
- `src/components` — layout, marketplace, dashboard, and UI components
- `src/context` — auth and cart React contexts
- `src/lib` — API client, auth helpers, validation, formatting, and URL utilities
- `tests` — Node test suite covering proxy configuration, redirects, uploads, and helpers
