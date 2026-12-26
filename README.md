# PixelMart

### Premium Digital Product Marketplace

**PixelMart** is a full-stack, multi-vendor digital marketplace that
connects independent creators with customers looking for high-quality
digital products. From website templates and UI kits to source code,
graphics, e-books, and pitch decks, PixelMart provides a centralized
platform for discovering, purchasing, selling, and securely delivering
digital assets.

Built with Next.js, React, TypeScript, Node.js, Express, and MongoDB,
the platform combines a modern shopping experience with seller tools,
administrative controls, secure Stripe payments, and private digital
file delivery.

PixelMart is designed to make digital commerce simpler, safer, and more
accessible for creators and buyers.

------------------------------------------------------------------------

## 📚 Table of Contents

1.  [Project Overview](#-project-overview)
2.  [About PixelMart](#-about-pixelmart)
3.  [System Architecture](#-system-architecture)
4.  [Key Features](#-key-features)
5.  [User Functionalities](#-user-functionalities)
6.  [Admin Functionalities](#-admin-functionalities)
7.  [Payment & Revenue System](#-payment--revenue-system)
8.  [Digital Product Delivery](#-digital-product-delivery)
9.  [Security & Data Protection](#-security--data-protection)
10. [Technology Stack](#-technology-stack)
11. [Project Structure](#-project-structure)
12. [Installation & Setup](#-installation--setup)
13. [Environment Variables](#-environment-variables)
14. [Available Scripts](#-available-scripts)
15. [Deployment Guide](#-deployment-guide)
16. [Future Improvements](#-future-improvements)
17. [Screenshots](#-screenshots)
18. [Live Demo](#-live-demo)
19. [Contact](#-contact)

------------------------------------------------------------------------

## 🚀 Project Overview

PixelMart is a digital products marketplace built around four user
roles:

  -----------------------------------------------------------------------
  User Role                           Description
  ----------------------------------- -----------------------------------
  Visitor                             Explore products, categories, and
                                      creator storefronts.

  Buyer                               Purchase digital products, manage
                                      orders, download files, and submit
                                      reviews.

  Seller                              Publish digital products, manage
                                      listings, and track sales and
                                      earnings.

  Admin                               Manage users, approve sellers,
                                      moderate products, monitor
                                      transactions, and oversee the
                                      platform.
  -----------------------------------------------------------------------

The platform consists of two independent but integrated applications:

  -----------------------------------------------------------------------
  Application                         Responsibility
  ----------------------------------- -----------------------------------
  PixelMart Client                    Storefront, authentication,
                                      shopping cart, checkout, and
                                      role-based dashboards.

  PixelMart Server                    REST API, authentication, business
                                      logic, payment processing, file
                                      storage, analytics, and
                                      administration.
  -----------------------------------------------------------------------

The marketplace uses database-backed workflows, server-side
authorization, and verified payment processing.

------------------------------------------------------------------------

## 💡 About PixelMart

PixelMart provides independent creators with a platform to publish and
sell digital assets while giving customers a convenient way to discover
and purchase them.

The platform brings together:

-   A centralized marketplace for digital assets.
-   A structured seller application and approval process.
-   Product moderation before public publication.
-   Secure online payments through Stripe.
-   A 90/10 seller/platform accounting allocation.
-   Purchase-based authorization for digital downloads.
-   Verified customer reviews and ratings.
-   Dedicated analytics for buyers, sellers, and administrators.
-   An optional AI-powered marketplace assistant.

**The goal is to create a reliable digital commerce ecosystem where
creators can grow their businesses and buyers can access quality digital
resources with confidence.**

------------------------------------------------------------------------

## 🏗️ System Architecture

PixelMart follows a client-server architecture with separate frontend
and backend applications.

``` mermaid
flowchart TB
    subgraph Users
        V[Visitor]
        B[Buyer]
        S[Seller]
        A[Admin]
    end

    subgraph Client["PixelMart Client"]
        UI[Next.js Application]
        AUTH[Authentication]
        DASH[Role-Based Dashboards]
        CART[Cart and Checkout]
    end

    subgraph Server["PixelMart Server"]
        API[Express REST API]
        SEC[Authentication and Authorization]
        PRODUCT[Product Services]
        ORDER[Order Services]
        ANALYTICS[Analytics Services]
        AI[AI Assistant]
        PDF[PDF Invoice Service]
    end

    subgraph Database["Data and File Storage"]
        DB[(MongoDB)]
        GRID[(MongoDB GridFS)]
        LOCAL[Private Local Storage]
    end

    subgraph External["External Integrations"]
        STRIPE[Stripe]
        WEBHOOK[Stripe Webhooks]
        LLM[OpenAI or Gemini]
        GOOGLE[Google OAuth]
    end

    V --> UI
    B --> UI
    S --> UI
    A --> UI

    UI --> AUTH
    UI --> DASH
    UI --> CART

    AUTH --> API
    DASH --> API
    CART --> API

    API --> SEC
    SEC --> PRODUCT
    SEC --> ORDER
    SEC --> ANALYTICS
    SEC --> AI
    SEC --> PDF

    PRODUCT --> DB
    PRODUCT --> GRID
    PRODUCT --> LOCAL
    ORDER --> DB
    ANALYTICS --> DB
    PDF --> DB

    ORDER <--> STRIPE
    STRIPE --> WEBHOOK
    WEBHOOK --> API

    AI --> LLM
    AUTH --> GOOGLE
```

### Architecture Components

-   **Client Layer:** Handles user interaction, navigation,
    authentication interfaces, and dashboards.
-   **API Layer:** Processes requests and coordinates application
    business logic.
-   **Authentication Layer:** Verifies user identity and permissions.
-   **Database Layer:** Stores users, products, orders, payments,
    reviews, and categories.
-   **Storage Layer:** Maintains private digital assets using local
    storage or MongoDB GridFS.
-   **Payment Layer:** Integrates Stripe Checkout and webhook-based
    payment verification.
-   **AI Layer:** Provides optional AI-assisted marketplace discovery
    and role-aware support.

------------------------------------------------------------------------

## ✨ Key Features

### Marketplace and Product Discovery

-   Curated digital product marketplace.
-   Featured and trending products.
-   Category-based product browsing.
-   Search and filtering.
-   Price and rating filters.
-   Sorting and pagination.
-   Product detail pages with image galleries.
-   Public creator storefronts.

### Authentication and Account Management

-   Email and password authentication.
-   Optional Google OAuth integration.
-   JWT-based authentication.
-   Role-based access control.
-   Protected dashboard routes.
-   Profile management.
-   Blocked-account enforcement.

### Product Management

-   Digital product submission.
-   Product image uploads.
-   Product descriptions, categories, and tags.
-   Regular and discounted pricing.
-   Private digital file storage.
-   Product approval and rejection workflow.
-   Product editing and archival.

### Shopping and Orders

-   Persistent browser shopping cart.
-   Stripe Checkout integration.
-   Server-side order creation.
-   Payment verification.
-   Purchase history and order status tracking.
-   Payment receipts.
-   Downloadable PDF invoices.

### Saved Products and Comparison

-   Buyer saved-items list persisted through the server wishlist API.
-   Heart toggle on product cards and a Save for Later action on product
    pages.
-   Saved Items dashboard page at `/dashboard/buyer/saved` with a saved
    count in the navigation bar for buyers.
-   Product comparison selection (up to four products) stored in browser
    local storage.
-   Sticky comparison tray on public pages and a side-by-side comparison
    workspace at `/compare` showing price, format, size, seller, rating,
    sales, description, tags, and actions.
-   Comparison actions on product cards and product detail pages.

### Reviews and Ratings

-   Purchase-verified reviews.
-   Star-based rating system.
-   One review per purchased product.
-   Buyer review editing and deletion.
-   Seller read-only review access.
-   Admin review moderation.
-   Automatic rating recalculation.

### Analytics and Reporting

-   Buyer purchase statistics.
-   Seller sales and earnings reports.
-   Product performance insights.
-   Monthly revenue reports.
-   Admin marketplace analytics.
-   User and category distribution charts.

### Admin Audit Trail and CSV Export

-   Admin audit trail dashboard at `/dashboard/admin/audit-logs` listing
    recorded moderation actions with search, action, and target-type
    filters, pagination, and expandable metadata.
-   Human-readable action labels, category badges, metadata formatting,
    and summary counts in `src/lib/audit.ts`.
-   Export CSV button on the Admin Order Management page that applies the
    current search and payment-status filters.
-   Authenticated CSV download helper with token refresh, server-provided
    filename parsing, and error handling.
-   Compact page-number pagination for large admin order result sets.

### AI-Powered Assistant

-   Public product discovery assistance.
-   AI-generated product recommendations.
-   Buyer purchase and order assistance.
-   Seller sales and earnings insights.
-   Admin marketplace analytics assistance.
-   Configurable OpenAI or Google Gemini integration.

------------------------------------------------------------------------

## 👥 User Functionalities

### 1. Visitors and Buyers

  -----------------------------------------------------------------------
  Functionality                       Description
  ----------------------------------- -----------------------------------
  Explore Marketplace                 Browse featured, trending, and
                                      recently published products.

  Product Search                      Search products using keywords and
                                      filters.

  Product Details                     View descriptions, images, pricing,
                                      file information, and seller
                                      details.

  Creator Storefronts                 Explore individual creator profiles
                                      and products.

  User Registration                   Create an account using email and
                                      password.

  Google Sign-In                      Authenticate through Google when
                                      configured.

  Shopping Cart                       Add and manage unique digital
                                      products.

  Secure Checkout                     Complete purchases through Stripe
                                      Checkout.

  Order History                       Access previous purchases and
                                      payment statuses.

  Digital Downloads                   Download products after verified
                                      payment.

  PDF Invoices                        Download payment invoices for owned
                                      orders.

  Saved Items                         Save products for later, view them
                                      at `/dashboard/buyer/saved`, and see
                                      the saved count in the navigation.

  Product Comparison                  Select up to four products and
                                      compare them side by side at
                                      `/compare`.

  Product Reviews                     Submit, edit, and delete eligible
                                      reviews.

  Buyer Dashboard                     View purchases, spending,
                                      downloads, and reviews.

  AI Assistant                        Get assistance with products,
                                      purchases, and order information.

  Profile Settings                    Update personal information and
                                      profile details.
  -----------------------------------------------------------------------

### 2. Sellers and Creators

  -----------------------------------------------------------------------
  Functionality                       Description
  ----------------------------------- -----------------------------------
  Seller Application                  Apply to become a marketplace
                                      seller.

  Application Status                  Track pending, approved, or
                                      rejected applications.

  Seller Dashboard                    Monitor products, sales, revenue,
                                      and performance.

  Product Upload                      Submit digital products with images
                                      and downloadable files.

  Product Editing                     Update product descriptions,
                                      pricing, images, and files.

  Product Approval                    Track moderation status and
                                      rejection reasons.

  Sales History                       Review verified product sales.

  Earnings Report                     Monitor gross sales, commission,
                                      and net earnings.

  Customer Reviews                    View reviews and ratings for
                                      published products.

  Creator Profile                     Manage storefront name,
                                      description, and profile
                                      information.

  AI Assistant                        Analyze sales, earnings, and
                                      product performance.
  -----------------------------------------------------------------------

### 3. General Platform Features

-   Responsive desktop, tablet, and mobile interfaces.
-   About and Contact pages.
-   Become a Seller page.
-   Privacy Policy and Terms & Conditions pages.
-   Payment success, cancellation, and failure pages.
-   SEO and social-sharing metadata.
-   Custom PixelMart branding and application icons.
-   User-friendly notifications and error handling.

------------------------------------------------------------------------

## 🛡️ Admin Functionalities

The Admin Dashboard provides centralized control over the marketplace.

  -----------------------------------------------------------------------
  Module                              Administrative Capabilities
  ----------------------------------- -----------------------------------
  Dashboard Overview                  Monitor users, sellers, products,
                                      orders, revenue, and marketplace
                                      statistics.

  User Management                     Search, filter, change roles,
                                      block, and unblock users.

  Seller Applications                 Review, approve, or reject seller
                                      applications.

  Product Moderation                  Approve, reject, archive, or delete
                                      eligible products.

  Order Management                    View and monitor orders and payment
                                      statuses, filter them, and export
                                      matching orders as CSV.

  Payment Management                  Inspect transaction references,
                                      buyers, amounts, and payment
                                      statuses.

  Review Moderation                   Review and remove inappropriate
                                      customer reviews.

  Audit Trail                         Read the paginated, filterable log
                                      of admin moderation actions and
                                      order exports.

  Analytics                           Visualize revenue, orders, user
                                      growth, and category distribution.

  AI Assistant                        Ask questions about verified
                                      platform metrics and moderation
                                      queues.

  Profile Management                  Update administrative account
                                      information.
  -----------------------------------------------------------------------

### Administrative Safety Rules

-   Rejection actions require appropriate reasons.
-   Products with paid orders are archived instead of permanently
    deleted.
-   Admins cannot manually mark unverified orders as paid.
-   The last active administrator cannot be blocked or demoted.
-   Administrative operations require proper authorization.

------------------------------------------------------------------------

## 💳 Payment and Revenue System

PixelMart integrates Stripe Checkout for digital product transactions.

### Payment Workflow

``` mermaid
flowchart TD
    A[Buyer Selects Products] --> B[Add Products to Cart]
    B --> C[Proceed to Checkout]
    C --> D[Server Validates Products and Prices]
    D --> E[Create Pending Order and Payment]
    E --> F[Create Stripe Checkout Session]
    F --> G[Buyer Completes Payment]
    G --> H[Stripe Processes Transaction]
    H --> I[Webhook and Server Verification]
    I --> J{Payment Verified?}
    J -->|Yes| K[Mark Order as Paid]
    J -->|No| O[Handle Failed or Expired Payment]
    K --> L[Unlock Digital Downloads]
    K --> M[Generate PDF Invoice]
    K --> N[Record Sales and Earnings]
```

### Revenue Allocation Example

For a verified sale of \$100:

  Allocation             Amount
  ----------------- -----------
  Seller (90%)             \$90
  PixelMart (10%)          \$10
  **Total**           **\$100**

Commission and earnings are calculated on the server, not trusted from
client-submitted values.

### Payment Lifecycle

-   Create a pending order and payment record.
-   Initiate Stripe Checkout.
-   Process payment through Stripe.
-   Verify payment server-side.
-   Process Stripe webhook events.
-   Prevent duplicate order fulfillment.
-   Record verified sales and revenue.
-   Unlock purchased digital assets.
-   Generate payment invoices.

> **Important:** The 90/10 split represents the platform's accounting
> allocation. Actual transfers to seller bank accounts require a
> separately configured payout or Stripe Connect workflow.

------------------------------------------------------------------------

## 📦 Digital Product Delivery

Digital product security is one of PixelMart's core features.

### File Storage

  Environment             Storage
  ----------------------- ----------------------------
  Local Development       Private local disk storage
  Serverless Production   MongoDB GridFS

### Secure Download Workflow

1.  A seller uploads a digital product file.
2.  The backend validates the file extension and size.
3.  The file is stored in private storage.
4.  The product goes through administrative approval.
5.  A buyer purchases the approved product.
6.  The backend verifies the paid order and product ownership.
7.  The authorized buyer receives the file through a protected download
    endpoint.

### Supported File Formats

-   ZIP archives
-   PDF documents
-   Figma files
-   Sketch files
-   Photoshop files
-   Adobe Illustrator files
-   SVG graphics
-   PowerPoint presentations
-   Word documents
-   EPUB e-books
-   JSON packages
-   GZIP archives

Private product files are not exposed through public static URLs.

------------------------------------------------------------------------

## 🔐 Security and Data Protection

PixelMart implements multiple security mechanisms to protect users,
transactions, and digital assets.

  -----------------------------------------------------------------------
  Security Layer                      Implementation
  ----------------------------------- -----------------------------------
  Authentication                      Better Auth

  Token Verification                  RS256 JWT and JWKS

  Authorization                       Role-based access control

  Request Validation                  Zod and Mongoose validation

  API Protection                      Helmet, request IDs, no-store
                                      headers on private API responses,
                                      and rate limiting (stricter on
                                      payment routes)

  CORS                                Explicit origin allowlist

  Payment Security                    Stripe signature and session
                                      verification

  Export Security                     Formula-injection protection,
                                      row cap, and private no-store CSV
                                      responses

  Download Security                   Authentication and
                                      purchase-ownership checks

  File Upload Security                Extension, size, and field
                                      validation

  Account Protection                  Blocked-account enforcement

  Data Protection                     Environment-based secrets and
                                      private file storage

  Review Protection                   Verified-purchase requirements and
                                      ownership checks
  -----------------------------------------------------------------------

Additional security practices:

-   Server-side price calculation.
-   Server-derived user identity.
-   Protected administrative operations with an immutable audit trail.
-   Prevention of duplicate payment fulfillment.
-   Private, non-cacheable download and export responses.
-   Sanitized file storage names.
-   Sensitive storage references excluded from public product responses.
-   Server-generated request correlation IDs echoed in error responses.
-   Skip-to-content links and keyboard-dismissible mobile navigation for
    accessibility.

### Accessibility and UX

-   Skip links in the public and dashboard shells target the main content
    region.
-   Mobile navigation and dashboard sidebar close with the Escape key and
    expose `aria-expanded` / `aria-controls` state.
-   Comparison and saved-item toggles expose `aria-pressed` state and
    descriptive labels.
-   Notifications use Sonner toasts for success, error, and limit states.

------------------------------------------------------------------------

## 🛠️ Technology Stack

### Frontend

  Technology         Purpose
  ------------------ --------------------------------
  Next.js 16.5       React framework and App Router
  React 19.3         User interface
  TypeScript 5       Type safety
  Tailwind CSS 4.3   Styling
  Lucide React       Icons
  Motion             UI animations
  Recharts           Analytics and charts
  Sonner             Notifications

### Backend

  Technology                Purpose
  ------------------------- ---------------------------------------
  Node.js                   Runtime environment
  Express 5.3               REST API framework
  TypeScript 5.9            Backend development
  MongoDB                   Database
  Mongoose 9.13             Database modeling
  MongoDB Native Driver 7   GridFS and native database operations
  Better Auth 1.7           Authentication
  JSON Web Token            Token verification
  Multer                    File upload handling
  Zod                       Request validation

### External Services and Infrastructure

  Technology        Purpose
  ----------------- --------------------------------
  Stripe            Online payments
  Stripe Webhooks   Payment event processing
  MongoDB GridFS    Private file storage
  OpenAI            Optional AI integration
  Google Gemini     Optional AI integration
  Google OAuth      Optional social authentication
  Vercel            Deployment
  Git and GitHub    Version control

### Development Tools

-   ESLint
-   TypeScript Compiler
-   tsx
-   Node.js Test Runner
-   npm

------------------------------------------------------------------------

## 📁 Project Structure

``` text
PixelMart/
├── pixelmart-client/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── products/
│   │   │   ├── compare/
│   │   │   ├── creators/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── become-seller/
│   │   │   ├── checkout/
│   │   │   ├── payment/
│   │   │   ├── dashboard/
│   │   │   │   ├── buyer/
│   │   │   │   ├── seller/
│   │   │   │   └── admin/
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   ├── privacy-policy/
│   │   │   └── terms/
│   │   ├── components/
│   │   │   ├── layout/          # PublicShell, DashboardShell, Navbar
│   │   │   ├── marketplace/     # ProductCard, CompareTray, AI panel
│   │   │   └── providers/
│   │   ├── context/             # Auth, Cart, Wishlist, Compare
│   │   ├── lib/                 # api, compare, audit, pagination, utils
│   │   └── types/
│   ├── tests/
│   ├── next.config.ts
│   ├── .env.example
│   └── package.json
│
├── pixelmart-server/
│   ├── src/
│   │   ├── app.ts
│   │   ├── server.ts
│   │   ├── config/
│   │   ├── lib/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── tests/
│   ├── vercel.json
│   ├── .env.example
│   └── package.json
│
└── README.md
```

------------------------------------------------------------------------

## 🔧 Installation and Setup

### Prerequisites

Make sure the following tools and services are available:

-   Node.js (use a version supported by the project dependencies).
-   npm.
-   MongoDB or a MongoDB Atlas database.
-   Stripe account and API keys.
-   Git.

### 1. Clone the Repositories

``` bash
git clone https://github.com/prantodev1/PixelMart_client.git
git clone https://github.com/prantodev1/PixelMart_server.git
```

### 2. Install Dependencies

``` bash
cd PixelMart_client
npm install
```

In a separate terminal:

``` bash
cd PixelMart_server
npm install
```

### 3. Configure Environment Variables

Create the required `.env` files using each application's `.env.example`
as the source of truth. Add the values for your local database,
authentication, Stripe, storage, and optional AI integrations.

Do not commit `.env` files or expose secret keys.

### 4. Start the Applications

Use the development scripts defined in each application's
`package.json`. See the Available Scripts section below.

> **Note:** The scripts above are the ones defined in
> `package.json`. The environment variable names below come from
> `.env.example`; configure real values locally and in your deployment
> platform.

------------------------------------------------------------------------

## 🔑 Environment Variables

The exact variable names and required values are defined in:

-   `PixelMart_client/.env.example` (client)
-   `PixelMart_server/.env.example` (server)

Client variables:

-   `BACKEND_URL`: server-side Express backend origin used by the Next.js
    `/api/:path*` rewrite (defaults to `http://localhost:5000` outside
    production).
-   `NEXT_PUBLIC_APP_URL`: public Next.js application URL used for
    metadata and OAuth fallbacks.

The client proxies browser API calls to the same origin under `/api`, and
`next.config.ts` rewrites `/api/:path*` to `BACKEND_URL`. Server variables
such as `CLIENT_URL`, `BETTER_AUTH_URL`, `MONGODB_URI`,
`STRIPE_SECRET_KEY`, and `AI_API_KEY` are documented in
`PixelMart_server/README.md` and `PixelMart_server/.env.example`.

Never expose server secrets through client-side environment variables or
commit credentials to Git.

------------------------------------------------------------------------

## 📜 Available Scripts

Client scripts defined in `package.json`:

``` bash
npm run dev      # next dev
npm run build    # next build
npm run start    # next start
npm run lint     # eslint
npm test         # node --test tests/*.test.mjs
```

Client tests cover pure helpers such as audit formatting, authentication
redirect sanitization, download filename parsing, API route/upload
validation, pagination/export query building, comparison state
transitions, and pagination ranges. They do not require a running backend
or browser.

------------------------------------------------------------------------

## 🚀 Deployment Guide

PixelMart is intended to be deployed with separate frontend and backend
applications.

### Deployment Checklist

1.  Push the client and server repositories to GitHub.
2.  Import each repository into the appropriate Vercel project.
3.  Configure the correct project root directory and build settings.
4.  Add the required environment variables from each application's
    `.env.example` file (`BACKEND_URL` and `NEXT_PUBLIC_APP_URL` on the
    client; database, auth, Stripe, storage, and optional AI variables on
    the server).
5.  Configure the production MongoDB database and required storage
    settings.
6.  Configure Stripe production credentials and the webhook endpoint.
7.  Set the allowed client origin in the backend CORS configuration.
8.  Configure authentication URLs and trusted origins for production.
9.  Deploy both applications.
10. Test registration, login, seller approval, product moderation,
    checkout, webhook verification, invoices, protected downloads, saved
    items, product comparison, audit logs, and CSV export.

> Deployment configuration depends on the actual Vercel project settings
> and environment variables. Verify these values in the deployment
> dashboard before going live.

------------------------------------------------------------------------

## 🔮 Future Improvements

Potential future enhancements include:

-   Dedicated seller payouts through Stripe Connect.
-   Advanced marketplace search and recommendations.
-   Price-drop alerts for saved products.
-   Product bundles and subscription plans.
-   Multi-currency support.
-   Advanced seller marketing tools.
-   Expanded analytics and business intelligence.
-   Automated email notifications.
-   Product licensing and download version management.

------------------------------------------------------------------------

## 🖼️ Screenshots

Add screenshots of the actual application to help visitors understand
the interface.

Suggested screenshots:

-   Marketplace homepage
-   Product details page
-   Buyer dashboard
-   Seller dashboard
-   Admin dashboard
-   Stripe checkout or payment result page

Example Markdown:

``` md
![PixelMart Homepage](./screenshots/homepage.png)
```

Make sure the image path matches the screenshot's actual location in the
repository.

------------------------------------------------------------------------

## 🌐 Live Demo

  ---------------------------------------------------------------------------------------------
  Resource                            URL
  ----------------------------------- ---------------------------------------------------------
  Live Website                        [PixelMart](https://pixel-mart-client-wine.vercel.app/)

  Client Repository                   [PixelMart
                                      Client](https://github.com/prantodev1/PixelMart_client)

  Server Repository                   [PixelMart
                                      Server](https://github.com/prantodev1/PixelMart_server)
  ---------------------------------------------------------------------------------------------

------------------------------------------------------------------------

## 📬 Contact

Have questions, suggestions, or collaboration opportunities? Feel free
to connect.

  ----------------------------------------------------------------------------------------
  Platform                            Details
  ----------------------------------- ----------------------------------------------------
  **Developer**                       Pranto Paul

  **GitHub**                          [@prantodev1](https://github.com/prantodev1)

  **Portfolio**                       [Visit
                                      Portfolio](https://protfolio-rust-ten.vercel.app/)

  **Email**                           <prentodev@gmail.com>
  ----------------------------------------------------------------------------------------

**Let's connect and build something meaningful together!**

**PixelMart --- Create. Discover. Sell. Grow.**

*Empowering creators. Connecting ideas. Simplifying digital commerce.*
