# PixelMart

### Premium Digital Product Marketplace

PixelMart is a full-stack, multi-vendor marketplace where independent creators sell digital products — website templates, UI kits, source code packages, graphics and vectors, e-books, and pitch decks — to verified buyers through secure Stripe checkout and purchase-gated private downloads.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [About the Platform](#2-about-the-platform)
3. [Key Features](#3-key-features)
4. [Technologies Used](#4-technologies-used)
5. [User Features](#5-user-features)
6. [Admin Features](#6-admin-features)
7. [Payment & Checkout System](#7-payment--checkout-system)
8. [Security Features](#8-security-features)
9. [Project Screenshots](#9-project-screenshots)
10. [Live Website URL](#10-live-website-url)
11. [Installation Guide](#11-installation-guide)
12. [Environment Configuration](#12-environment-configuration)
13. [Local Development Setup](#13-local-development-setup)
14. [Project Structure](#14-project-structure)
15. [Available Scripts](#15-available-scripts)
16. [Deployment Information](#16-deployment-information)
17. [Support & Contact Information](#17-support--contact-information)

---

## 1. Project Overview

PixelMart connects digital creators with buyers who need production-ready assets. The project is split into two applications:

| Application | Purpose | Repository Folder |
| --- | --- | --- |
| **PixelMart Client** | Customer-facing storefront, authentication, checkout, and role-based dashboards | `pixelmart-client/` |
| **PixelMart Server** | REST API, authentication, payments, private file storage, analytics, moderation, and AI services | `pixelmart-server/` |

Every part of the experience is backed by real, database-driven functionality: sellers submit products, admins review them, buyers pay through Stripe, and purchased files are delivered through protected downloads.

---

## 2. About the Platform

PixelMart is built for three primary user groups:

- **Buyers** who want reliable, curated digital assets with transparent pricing, verified reviews, and instant access after payment.
- **Sellers / Creators** who want to publish digital products, track sales and earnings, and keep **90% net earnings** on every verified sale.
- **Administrators** who manage users, approve sellers and products, monitor orders and payments, and moderate reviews.

### How the Marketplace Works

1. A visitor creates a Buyer account with email/password or Google OAuth (when configured).
2. A Buyer applies to become a Seller through the Seller Application page.
3. An Admin reviews the application and upgrades approved applicants to Seller.
4. Sellers upload digital products with descriptions, pricing, preview images, and a private digital file.
5. New or edited products remain in `pending` status until an Admin approves, rejects, or archives them.
6. Buyers browse the approved catalog, add products to their cart, and pay through Stripe Checkout.
7. After server-side payment verification, the order is marked paid and downloads are unlocked for that buyer only.
8. Verified buyers can submit one review per purchased product; Admins can remove reviews that violate marketplace guidelines.

---

## 3. Key Features

- **Curated marketplace catalog** — only approved products appear publicly, with featured and trending sections.
- **Search, filtering, sorting, and pagination** — filter by category, file type, price range, and minimum rating; sort by newest, price, or best selling.
- **Product detail pages** — image gallery, descriptions, tags, file metadata, seller profile link, pricing, and published customer reviews.
- **Public creator storefronts** — creator profiles with storefront details and published products.
- **Role-based dashboards** — dedicated experiences for Buyers, Sellers, and Admins.
- **Verified customer reviews** — purchase-gated reviews with star ratings, edit/delete controls for buyers, read-only seller views, and Admin moderation.
- **Stripe Checkout** — server-computed totals, verified payments, webhook processing, and PDF payment invoices.
- **Private digital delivery** — product files are stored privately and streamed only to buyers with a verified paid order.
- **Seller product management** — submit, edit, and manage digital products through the approval lifecycle.
- **Analytics and reporting** — buyer purchase history, seller sales and earnings reports, and Admin charts for revenue, orders, users, and categories.
- **AI assistant (optional)** — public product discovery plus role-aware buyer, seller, and Admin assistance grounded in verified platform data.
- **Seller onboarding workflow** — application submission with pending, approved, and rejected states.
- **Professional browser branding** — custom PixelMart favicon and app icons, branded page titles, meta descriptions, and Open Graph/Twitter sharing metadata.

---

## 4. Technologies Used

| Layer | Technology |
| --- | --- |
| **Frontend framework** | Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript 5 |
| **Frontend styling** | Tailwind CSS 4.3, class-variance-authority, clsx, tailwind-merge |
| **Frontend UI & motion** | lucide-react icons, Motion animations, Sonner toast notifications |
| **Frontend data & charts** | Recharts, native Fetch API through a same-origin `/api` proxy |
| **Backend runtime** | Node.js, Express 5.3, TypeScript 5.9 |
| **Database** | MongoDB with Mongoose 9.13 and the native MongoDB driver 7 |
| **Authentication** | Better Auth 1.7 (email/password + optional Google OAuth), RS256 JWT plugin, jsonwebtoken |
| **Payments** | Stripe Checkout, Stripe webhooks, Stripe server SDK 23, `@stripe/stripe-js` on the client |
| **File storage** | Local private disk storage in development, MongoDB GridFS on serverless/read-only runtimes |
| **File uploads** | Multer with extension, size, and field-count validation |
| **Validation** | Zod request validation and Mongoose schema validation |
| **PDF invoices** | Server-generated PDF payment invoices (Stripe payment metadata included) |
| **Security middleware** | Helmet, origin-allowlisted CORS, express-rate-limit, cookie-parser |
| **AI assistant (optional)** | OpenAI or Google Gemini through a configurable `AI_API_KEY` |
| **Tooling** | ESLint, Node.js test runner, tsx, TypeScript compiler, npm |

---

## 5. User Features

### Visitors & Buyers

| Feature | Description |
| --- | --- |
| **Browse marketplace** | View featured products, trending products, featured creators, platform highlights, and customer reviews on the home page. |
| **Explore products** | Search the catalog and filter by category, file type, price range, and rating. Sort results and navigate paginated pages. |
| **Product details** | Review the gallery, short/full description, tags, file type, file size, total sales, seller information, and published reviews. |
| **AI product discovery** | Ask the optional AI assistant for product recommendations from the approved catalog. |
| **Accounts** | Register or sign in with email/password; optional Google Sign-In when configured. |
| **Shopping cart** | Add approved digital products to a persistent browser cart and review items before checkout. |
| **Secure checkout** | Complete payment through Stripe Checkout and receive a verified order confirmation. |
| **Payment receipts** | View and print an invoice-style payment receipt after successful checkout. |
| **My Purchases** | View order history, payment status, purchased items, and download paid assets. |
| **PDF invoices** | Download server-generated payment invoice PDFs for owned orders. |
| **Reviews** | Submit one review per verified purchased product, and edit or delete your own reviews. |
| **Buyer dashboard** | Track total purchases, total spend, downloadable assets, recent purchases, downloads, and submitted reviews. |
| **Buyer AI assistant** | Ask about approved products, prices, ratings, personal purchase history, and order statuses. |
| **Profile management** | Update name, profile image, phone, billing address, and bio. |

### Sellers / Creators

| Feature | Description |
| --- | --- |
| **Seller application** | Submit a storefront application with store name, description, portfolio URL, and expertise. |
| **Seller dashboard** | View product counts, sales totals, gross revenue, platform commission, estimated net earnings, average rating, and monthly performance. |
| **Product publishing** | Upload a product with title, category, descriptions, preview images, pricing, optional discount price, tags, and a private digital file. |
| **Product management** | View products by approval status; edit product details and optionally replace the digital file. |
| **Approval workflow** | New or updated products follow the Admin moderation flow; sellers can see status and rejection reasons. |
| **Sales & earnings** | Review verified sales history with gross sale, 10% platform commission, and 90% net earnings per sale. |
| **Customer reviews** | View read-only customer reviews for your products, filtered by product and star rating. |
| **Profile management** | Update account details, store name, store description, and storefront information. |
| **Seller AI assistant** | Ask about daily/monthly sales, top products, earnings, commission, and product approval counts. |

### General User Features

- Public **About**, **Contact**, **Become a Seller**, **Privacy Policy**, and **Terms & Conditions** pages.
- Clear **payment success**, **cancelled**, and **failed** result pages.
- Responsive layouts for desktop, tablet, and mobile.
- Access control that redirects unauthenticated users to login and prevents users from opening dashboards that do not belong to their role.

---

## 6. Admin Features

Admins have a dedicated dashboard for platform-wide oversight:

- **Overview analytics** — total users, buyers, sellers, products, pending approvals, pending seller applications, total orders, paid orders, verified gross revenue, monthly revenue, user registration growth, and category distribution charts.
- **User management** — search and filter users, change roles between buyer, seller, and admin, and block or unblock accounts.
- **Seller application review** — approve or reject applications with a required rejection reason; approval upgrades the user to Seller.
- **Product moderation** — view all products, search and filter by status, approve, reject with a required reason, archive, or delete unused products. Products with paid orders are archived instead of permanently deleted.
- **Order monitoring** — view orders with pagination, search, and payment status filters. Admins can inspect orders but cannot manually mark an unverified order as paid.
- **Payment monitoring** — view Stripe payment records with transaction, order, buyer, amount, and status details.
- **Review moderation** — view all reviews and remove violating reviews with a required moderation reason; removing a review recalculates the product rating.
- **Admin AI assistant** — query verified marketplace metrics, approval queues, payments, and review summaries.
- **Profile management** — update personal account information.

Safety rules prevent the last active Admin from being blocked or demoted.

---

## 7. Payment & Checkout System

PixelMart uses **Stripe Checkout** with server-side verification and fulfillment.

### Checkout Flow

1. The buyer adds approved products to the cart and starts checkout.
2. The server validates product availability, calculates prices and commissions on the server, and creates a pending Order and Payment record.
3. A Stripe Checkout Session is created for the order in USD.
4. The buyer completes payment on Stripe.
5. Stripe returns the buyer to the payment success page with the session and order identifiers.
6. The server verifies the session directly with Stripe and marks the order paid; a Stripe webhook also processes completed, expired, or failed sessions.
7. Downloads are unlocked only for verified paid orders.

### Pricing & Revenue Split

- Prices come from the product's effective price (discounted price when present, otherwise regular price).
- The platform retains a **10% commission**.
- Sellers receive **90% net earnings** per verified sale.
- Totals and commission amounts are recalculated server-side during checkout.

### Payment Statuses

Orders and payments track lifecycle states such as `pending`, `paid`, `failed`, and `cancelled`. Order fulfillment uses locking and transaction support to avoid double-processing paid orders or duplicate sales records.

### Receipts & Invoices

- The success page displays an invoice-style payment receipt with print support.
- The server generates downloadable PDF invoices for a buyer's own orders (and for Admins).

### Webhook Configuration

Configure Stripe to send events to:

```text
<BETTER_AUTH_URL>/api/orders/webhook
```

The webhook endpoint verifies Stripe signatures using `STRIPE_WEBHOOK_SECRET` from the raw request body and handles completed, expired, and failed checkout sessions.

---

## 8. Security Features

- **Authentication:** Better Auth with email/password and optional Google OAuth. Passwords require at least 6 characters with uppercase and lowercase letters; names require at least 2 characters.
- **JWT verification:** RS256-signed JWTs with issuer and audience validation, verified against Better Auth's JWKS public keys.
- **Role-based authorization:** Separate guards for Buyer, Seller, and Admin routes. The client also protects dashboard routes with an authorization guard.
- **Server-derived identity:** Protected API and AI routes derive the user's role from the verified database record rather than trusting request input.
- **Blocked account enforcement:** Blocked users cannot create sessions or access protected resources.
- **Server-side price and commission calculation:** Checkout totals and the 10%/90% split are never trusted from the browser.
- **Stripe webhook verification:** Webhook events are validated with the signing secret using the raw request body.
- **Server-side payment verification:** Checkout sessions are re-verified with Stripe, matched to the order, and checked for a paid status before fulfillment.
- **Private file storage:** Product files are not publicly served. Downloads require authentication plus a paid order containing that product.
- **Upload validation:** Only allowed digital file extensions are accepted (`.zip`, `.pdf`, `.fig`, `.sketch`, `.psd`, `.ai`, `.svg`, `.pptx`, `.docx`, `.epub`, `.json`, `.gz`), with configurable size limits and sanitized storage filenames.
- **Ownership checks:** Buyers can only view/pay for their own orders, download their own purchased files, and edit/delete their own reviews. Sellers can only manage their own products.
- **Review integrity:** Reviews require a verified paid purchase of the product; sellers cannot review their own products.
- **Input validation:** Zod schemas validate request payloads and query filters throughout the API.
- **Rate limiting:** Global API rate limiting (400 requests per 15 minutes per IP) and stricter AI endpoint limits (20 requests per minute per IP).
- **Security headers & CORS:** Helmet security headers and an explicit allow-list of trusted browser origins. Download responses set `Cache-Control: private, no-store` and `X-Content-Type-Options: nosniff`.
- **Reserved database name protection:** Reserved or invalid MongoDB database names are rejected at startup.
- **Data protection:** Private storage keys are excluded from product responses by default, and sensitive configuration values are read from environment variables only. Production requires a strong `BETTER_AUTH_SECRET` (at least 32 characters).

---

## 9. Project Screenshots

No application screenshots are currently included in this repository. Add final production screenshots here before sharing the documentation publicly.

---

## 10. Live Website URL

A verified public production URL is not currently recorded in this repository. After deployment, replace this section with the live client URL.

- **Local default:** `http://localhost:3000`
- **Production website:** `<LIVE_WEBSITE_URL>`

---

## 11. Installation Guide

### Prerequisites

- **Node.js** 20 or newer (LTS recommended) and **npm**
- **MongoDB** database (MongoDB Atlas or a local MongoDB instance)
- **Stripe account** for payments (test keys are sufficient for local development)
- Optional: **Google OAuth credentials** for Google Sign-In
- Optional: **OpenAI or Google Gemini API key** for the AI assistant

### Install Dependencies

Install each application separately:

```bash
# Backend API
cd pixelmart-server
npm install

# Frontend client
cd ../pixelmart-client
npm install
```

No global packages are required.

---

## 12. Environment Configuration

> **Security note:** Never commit `.env` files or real credentials. Only share secret values through secure channels. Use the provided `.env.example` files as templates.

### Client Environment Variables

Create `pixelmart-client/.env.local` from `pixelmart-client/.env.example`:

| Variable | Required | Description |
| --- | --- | --- |
| `BACKEND_URL` | Yes | Origin of the Express backend. Local default: `http://localhost:5000`. In production, use the deployed backend origin. |
| `NEXT_PUBLIC_APP_URL` | Yes | Public origin of the Next.js client, e.g. `http://localhost:3000`. Also used as `metadataBase` for SEO and social sharing metadata. |

The Next.js app proxies browser requests from `/api/*` to `BACKEND_URL/api/*`, keeping browser API calls same-origin.

### Server Environment Variables

Create `pixelmart-server/.env` from `pixelmart-server/.env.example`:

#### Core

| Variable | Required | Description |
| --- | --- | --- |
| `PORT` | No | API port. Default: `5000`. |
| `NODE_ENV` | No | `development`, `production`, or `test`. |
| `MONGODB_URI` | Yes | MongoDB connection string including the database path. |
| `MONGODB_DB_NAME` | Yes | Application database name. Use `pixelmart` or another application-specific name; reserved names like `test`, `admin`, and `local` are rejected. |
| `CLIENT_URL` | Yes | Public frontend origin used for CORS, OAuth redirects, and Stripe success/cancel URLs. |
| `BETTER_AUTH_SECRET` | Yes | Strong random secret; production requires at least 32 characters. |
| `BETTER_AUTH_URL` | Yes | Public origin of the Express backend, e.g. `http://localhost:5000`. |

#### Optional Integrations

| Variable | Required | Description |
| --- | --- | --- |
| `DNS_SERVERS` | No | Comma-separated DNS resolvers if MongoDB Atlas SRV lookups are blocked locally. |
| `GOOGLE_CLIENT_ID` | No | Google OAuth client ID. |
| `GOOGLE_CLIENT_SECRET` | No | Google OAuth client secret. |
| `CORS_ORIGINS` | No | Comma-separated extra allowed browser origins, such as preview deployments. |
| `STRIPE_SECRET_KEY` | No* | Stripe secret key. Required for checkout and payment verification. |
| `STRIPE_WEBHOOK_SECRET` | No* | Stripe webhook signing secret. Required for webhook processing. |
| `AI_API_KEY` | No | OpenAI or Google Gemini API key. Key prefix `sk-` selects OpenAI; other keys use Gemini. |

\* Required for the payment flow to work end to end.

#### Storage & Branding

| Variable | Required | Description |
| --- | --- | --- |
| `STORAGE_DRIVER` | No | `local` for local development, `gridfs` for MongoDB GridFS. Serverless runtimes such as Vercel/Lambda force GridFS. |
| `PRIVATE_STORAGE_DIR` | No | Local storage directory. Defaults to `storage/private-files`. |
| `GRIDFS_BUCKET_NAME` | No | GridFS bucket name. Default: `privateAssets`. |
| `MAX_UPLOAD_MB` | No | Maximum upload size in megabytes. Default: `4`. |
| `BUSINESS_NAME` | No | Business name printed on invoice PDFs. Default: `PixelMart`. |
| `BUSINESS_ADDRESS` | No | Business address printed on invoice PDFs. |
| `SUPPORT_EMAIL` | No | Support email printed on invoice PDFs. |
| `SUPPORT_PHONE` | No | Support phone printed on invoice PDFs. |

#### Local Seeding

| Variable | Required | Description |
| --- | --- | --- |
| `SEED_ADMIN_EMAIL` | No | Email for the initial Admin account. |
| `SEED_ADMIN_PASSWORD` | No | Password for the initial Admin account. Must be at least 6 characters with uppercase and lowercase letters. |
| `SEED_DEMO_PRODUCTS` | No | Seeds sample approved products into an empty database when enabled (defaults to enabled in local development). |

Default categories are seeded when the database has no categories. Sample reviews are not seeded, so the Customer Reviews section may show an empty state on a fresh database.

### Google OAuth Redirect URI

If Google Sign-In is enabled, register this authorized redirect URI in Google Cloud Console:

```text
<CLIENT_URL>/api/auth/callback/google
```

### Stripe Webhook Endpoint

```text
<BETTER_AUTH_URL>/api/orders/webhook
```

---

## 13. Local Development Setup

Run the backend and frontend in two separate terminals.

### Step 1 — Start the Backend API

```bash
cd pixelmart-server
cp .env.example .env
# Fill in required values in .env
npm run dev
```

The API listens on `http://localhost:5000` by default. Verify it is running:

```text
GET http://localhost:5000/api/health
```

On startup, the server connects lazily to MongoDB, creates default categories when the database is empty, and optionally seeds an Admin account and demo products based on environment variables.

### Step 2 — Start the Frontend Client

```bash
cd pixelmart-client
cp .env.example .env.local
# Set BACKEND_URL=http://localhost:5000 and NEXT_PUBLIC_APP_URL=http://localhost:3000
npm run dev
```

Open `http://localhost:3000`.

### Local Stripe Webhook Testing

Use the Stripe CLI (or configure a public tunnel) and forward events to the backend webhook endpoint. Store the generated signing secret as `STRIPE_WEBHOOK_SECRET` in the server environment.

---

## 14. Project Structure

```text
.
├── pixelmart-client/
│   ├── public/                         # Static assets
│   ├── src/
│   │   ├── app/                        # Next.js App Router pages, layouts, and metadata files
│   │   │   ├── layout.tsx              # Root layout, default metadata, SEO and social metadata
│   │   │   ├── favicon.ico             # Multi-size PixelMart favicon
│   │   │   ├── icon.svg                # Scalable PixelMart icon
│   │   │   ├── apple-icon.png          # Apple touch icon
│   │   │   ├── opengraph-image.png     # Open Graph sharing image
│   │   │   ├── twitter-image.png       # Twitter sharing image
│   │   │   ├── page.tsx                # Home page
│   │   │   ├── products/               # Catalog and product detail pages
│   │   │   ├── creators/[id]/          # Public creator storefronts
│   │   │   ├── login/ register/        # Authentication pages
│   │   │   ├── become-seller/          # Seller application page
│   │   │   ├── checkout/               # Cart and checkout page
│   │   │   ├── payment/                # Success, cancelled, failed pages
│   │   │   ├── dashboard/
│   │   │   │   ├── buyer/              # Buyer overview, purchases, reviews, profile
│   │   │   │   ├── seller/             # Seller overview, products, sales, earnings, reviews, profile
│   │   │   │   └── admin/              # Admin overview, users, sellers, products, orders, payments, reviews, profile
│   │   │   ├── about/ contact/         # Informational pages
│   │   │   └── privacy-policy/ terms/  # Legal pages
│   │   ├── components/                 # Layout, marketplace, dashboard, auth, payment, and UI components
│   │   ├── context/                    # Auth and Cart React contexts
│   │   ├── lib/                        # API client, auth client, formatting, validation, helpers
│   │   └── types/                      # Shared TypeScript types
│   ├── tests/                          # Node.js client tests
│   ├── next.config.ts                  # Next.js config and API rewrites
│   ├── .env.example
│   └── package.json
│
└── pixelmart-server/
    ├── src/
    │   ├── app.ts                      # Express app and route mounting
    │   ├── server.ts                   # Local server entry point
    │   ├── config/                     # Environment, database, and seed configuration
    │   ├── lib/                        # Auth, storage, uploads, payments, ratings, AI provider, PDF helpers
    │   ├── middlewares/                # Auth, role guards, error handling
    │   ├── models/                     # Mongoose models: User, Product, Category, Order, Payment, Review
    │   ├── routes/                     # users, categories, products, orders, reviews, dashboard, admin, ai, health
    │   └── services/                   # Analytics, AI assistant, invoice services
    ├── tests/                          # Node.js server tests
    ├── vercel.json                     # Vercel serverless function configuration
    ├── .env.example
    └── package.json
```

---

## 15. Available Scripts

### Client (`pixelmart-client`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server. |
| `npm run build` | Create an optimized production build. |
| `npm run start` | Serve the production build. |
| `npm run lint` | Run ESLint. |
| `npm test` | Run the client Node.js test suite (`tests/*.test.mjs`). |

### Server (`pixelmart-server`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Express API in watch mode with `tsx`. |
| `npm run build` | Compile TypeScript to `dist/`. |
| `npm run start` | Start the compiled API from `dist/server.js`. |
| `npm run lint` | Run ESLint on `src`. |
| `npm test` | Run the server test suite (`tests/*.test.ts`). |
| `npm run migrate:gridfs` | Migrate locally stored private uploads into MongoDB GridFS. |

---

## 16. Deployment Information

The application is designed for deployment with the **Next.js client** and **Express backend** hosted separately.

### Recommended Deployment Topology

| Component | Platform | Notes |
| --- | --- | --- |
| **Client** | Vercel (or any Next.js host) | Set `BACKEND_URL` to the deployed backend origin and `NEXT_PUBLIC_APP_URL` to the deployed frontend origin. |
| **Server** | Vercel serverless functions (configuration included) | `src/app.ts` exports the Express app; `vercel.json` configures the function timeout (60 seconds). |
| **Database** | MongoDB Atlas | Provide `MONGODB_URI` and an application-specific `MONGODB_DB_NAME`. |
| **File storage** | MongoDB GridFS on serverless | Local disk is read-only on Vercel/Lambda, so the server automatically uses GridFS. |

### Production Configuration Checklist

1. Set all required client and server environment variables in the hosting dashboards.
2. Ensure `CLIENT_URL` on the server exactly matches the deployed frontend origin.
3. Ensure `BETTER_AUTH_URL` matches the deployed backend origin.
4. Set a strong `BETTER_AUTH_SECRET` of at least 32 characters.
5. Configure Stripe live/test keys and register the production webhook URL.
6. Register the production Google OAuth redirect URI if using Google Sign-In.
7. Set `CORS_ORIGINS` if preview or additional trusted domains should access the API.
8. Migrate any locally stored uploads to GridFS with `npm run migrate:gridfs` before switching storage drivers.
9. Verify the deployment with `GET /api/health`.
10. Set `NEXT_PUBLIC_APP_URL` so canonical, Open Graph, and Twitter metadata resolve to the production domain.
11. Add the live website URL and screenshots to this README.

---

## 17. Support & Contact Information

> The details below are placeholders. Replace them with the official contact information before sharing this document publicly.

| Channel | Details |
| --- | --- |
| **Support Email** | `<support-email@your-domain.com>` |
| **Phone** | `<+1-000-000-0000>` |
| **Website** | `<https://your-domain.com>` |
| **GitHub** | `<https://github.com/your-organization/pixelmart>` |

Invoice branding and support details can be customized through the server's `BUSINESS_NAME`, `BUSINESS_ADDRESS`, `SUPPORT_EMAIL`, and `SUPPORT_PHONE` environment variables.

---

© 2026 PixelMart. All rights reserved.
