# RedThread

RedThread is a full-stack blood donation coordination platform built to connect verified donors, volunteers, and hospital requesters across all 64 districts of Bangladesh in real time.

- **Live Application:** [https://red-thread-gamma.vercel.app](https://red-thread-gamma.vercel.app/)
- **Backend Service:** [https://red-thread-server.vercel.app](https://red-thread-server.vercel.app/) (`red-thread-server`)
- **Framework:** Next.js 16.5.3 (App Router, React 19, TypeScript, Tailwind CSS v4)

---

## Purpose

During medical emergencies, finding a compatible, eligible blood donor quickly is often delayed by fragmented social media posts and unverified phone lists. RedThread centralizes the entire lifecycle into a single operational workflow:

- Public discovery of active blood requests and district-level donor availability.
- Eligibility enforcement with automatic 90-day post-donation cooldown tracking.
- Role-based dashboards for Donors, Volunteers, and Administrators.
- Transparent community funding via Stripe Checkout and verified dispatch feedback.

---

## Key Features

### Public Experience
- **Hero & Live Demand Overview:** Video-backed hero section and real-time regional blood demand summary showing open requests per blood group, urgent requests (within 3 hours), and nearest hospital dispatch times.
- **Public Blood Donation Requests (`/blood-requests`):** Browse all `pending` blood requests with blood group filters, card/table view toggle, and protected request details (`/blood-requests/[id]`) with post-login callback redirect.
- **Search Donors & Print/PDF Export (`/search`):** Filter active donors by blood group, district, and upazila (all 64 districts of Bangladesh), with a dedicated print/PDF donor directory view including phone numbers.
- **Eligibility Check & Process Simulation:** Interactive donor eligibility checker and automated step-by-step dispatch timeline.
- **Community Testimonials & Contact:** Server-backed donor/volunteer feedback carousel and contact form powered by Resend, plus direct WhatsApp and Telegram dispatch links.

### Authentication & Route Protection
- **Better Auth Integration:** Email/password registration (with mandatory phone number, blood group, district, upazila, and ImgBB avatar upload) and Google OAuth sign-in.
- **Edge Route Protection (`src/proxy.ts`):** Protects `/dashboard/:path*`, `/funding/:path*`, and `/blood-requests/:path+`, redirecting unauthenticated visitors to `/login?callbackUrl=...` and returning them to their target page after sign-in.

### Role-Based Dashboards (`/dashboard`)
- **Donor Dashboard:**
  - Welcome overview, monthly activity chart, and up to 3 recent donation requests with inline status actions (`inprogress` to `done` or `canceled`).
  - Full request management (`/dashboard/my-donation-requests`), request creation (`/dashboard/create-donation-request`), editing (`/dashboard/edit-donation-request/[id]`), and clickable **Donor Info** profiles (`/dashboard/donors`).
  - Editable user profile (`/dashboard/profile`, email locked) and feedback submission (`/dashboard/feedback`).
- **Volunteer Dashboard:**
  - Shared operational overview with platform-wide statistics (Total Donors, Total Funding, Total Blood Requests).
  - Manage all blood donation requests (`/dashboard/all-blood-donation-request`) with status filtering and status update permissions.
- **Admin Dashboard:**
  - Full user management (`/dashboard/all-users`) with server-side pagination, status filtering (`active` / `blocked`), name/email search, role promotion (`donor`, `volunteer`, `admin`), and block/unblock controls.
  - **Unblock Appeals (`/dashboard/appeals`):** Review appeals submitted by blocked users, add an admin note, and approve (automatically restoring account access) or reject.
  - **Feedback Moderation (`/dashboard/feedback`):** Review and remove inappropriate community feedback.
- **Blocked User Dashboard:**
  - Dedicated restricted workspace displaying account restriction details, suspended vs. read-only permissions (past history remains accessible), and an **Unblock Appeal** submission form.
- **AI Blood Donation Assistant (`/dashboard/ai-assistant` & Dashboard Widget):**
  - Role-aware assistant powered by Gemini that helps search matching requests, answer eligibility questions (with Markdown and KaTeX rendering), and confirm write actions before executing them.

### Funding (`/funding`)
- **Private Community Ledger:** Authenticated users can view verified BDT contributions, allocation breakdowns, and contribute via Stripe Checkout (`/funding/success`, `/funding/cancel`).

---

## Tech Stack & NPM Packages

| Category | Packages |
| :--- | :--- |
| **Core Framework** | `next` (`16.5.3`), `react` (`19.3.1`), `react-dom` (`19.3.1`), `typescript` |
| **Styling & UI** | `tailwindcss` (`4.3.3`), `@tailwindcss/turbopack`, `@base-ui/react`, `shadcn`, `class-variance-authority`, `tw-animate-css`, `lucide-react` |
| **Animation & Carousel** | `motion` (`15.0.3`), `embla-carousel-react` |
| **Authentication & Database** | `better-auth` (`1.7.31`), `@better-auth/mongo-adapter`, `mongodb` (`7.10.1`) |
| **Forms, Dates & Notifications** | `react-day-picker`, `sonner` |
| **Markdown & Math Rendering** | `react-markdown`, `remark-gfm`, `remark-math`, `rehype-katex`, `katex` |

---

## Project Structure

```text
red-thread/
├── public/                     # Static assets, logo, hero videos
├── src/
│   ├── app/
│   │   ├── blood-requests/     # Public list & private [id] details
│   │   ├── dashboard/          # Role-based workspace, appeals, donors, profile
│   │   ├── funding/            # Private Stripe funding ledger & callbacks
│   │   ├── login/              # Sign-in page
│   │   ├── register/           # Donor registration page
│   │   ├── search/             # Public donor search & print directory
│   │   ├── error.tsx           # Global error boundary
│   │   ├── loading.tsx         # Global loading state
│   │   └── not-found.tsx       # Custom 404 page
│   ├── components/             # UI primitives, dashboard, layout, sections
│   ├── lib/
│   │   ├── api/                # Typed REST client helpers for red-thread-server
│   │   ├── geo/                # Bangladesh 64 districts & upazilas dataset
│   │   ├── upload/             # ImgBB avatar upload helper
│   │   ├── auth.ts             # Better Auth server configuration
│   │   └── auth-client.ts      # Better Auth React client hooks
│   └── proxy.ts                # Route protection & auth callback redirects
├── next.config.ts              # Remote image patterns & video cache headers
└── package.json
```

---

## Environment Variables

Create a `.env.local` file inside `red-thread/` with the following variables:

```env
# Backend API & Auth URLs
NEXT_PUBLIC_API_URL=http://localhost:5000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000

# Better Auth Server Configuration
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:3000

# MongoDB Atlas Credentials (used by Better Auth adapter)
MONGO_DB_USERNAME=your_mongodb_username
MONGO_DB_PASSWORD=your_mongodb_password

# Google OAuth (optional for social sign-in)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# ImgBB Image Upload
NEXT_PUBLIC_IMGBB_API_KEY=your_imgbb_api_key
```

---

## Local Development

1. **Install dependencies:**
   ```bash
   cd red-thread
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```
   The frontend runs at `http://localhost:3000` (ensure `red-thread-server` is running at `http://localhost:5000`).

3. **Available scripts:**
   - `npm run dev` — Start Next.js in development mode
   - `npm run build` — Build production bundle
   - `npm run start` — Start production server
   - `npm run lint` — Run ESLint checks
   - `npx tsc --noEmit` — Run TypeScript type checking

---

## Deployment Notes (Vercel)

- Configure all environment variables from `.env.local` in your Vercel project settings, updating `NEXT_PUBLIC_API_URL` (`https://red-thread-server.vercel.app`), `NEXT_PUBLIC_BETTER_AUTH_URL` (`https://red-thread-gamma.vercel.app`), and `BETTER_AUTH_URL` (`https://red-thread-gamma.vercel.app`) to your production URLs.
- Ensure `CLIENT_URL` on `red-thread-server` includes your deployed frontend origin so CORS and authenticated cookies work across production routes.
- Remote image hostnames (`i.ibb.co`, `*.ibb.co`, `lh3.googleusercontent.com`, `*.googleusercontent.com`) are configured in `next.config.ts`.
