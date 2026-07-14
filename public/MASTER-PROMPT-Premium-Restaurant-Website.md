# MASTER PROMPT — Premium Restaurant Website (Full Rebuild)

> **Purpose:** Hand this document to a coding agent (e.g., Z.ai Code, Cursor, Claude) to recreate this exact website with a **different brand identity**. Every section, feature, animation, API route, and admin function is specified below.
>
> The reference implementation is a luxury Brazilian steakhouse (Fogo de Chão Bolivia) built with Next.js 16, TypeScript, Tailwind CSS 4, shadcn/ui, Prisma (SQLite), and Framer Motion. Replace all brand-specific content (name, colors, copy, images, video) with the new brand's identity while keeping the architecture, features, and code patterns identical.

---

## Table of Contents

1. [Brand Identity Swap Guide](#1-brand-identity-swap-guide)
2. [Technology Stack](#2-technology-stack)
3. [Project Structure](#3-project-structure)
4. [Database Schema (Prisma)](#4-database-schema-prisma)
5. [Theme & Design System](#5-theme--design-system)
6. [Public Website Sections (in order)](#6-public-website-sections-in-order)
7. [AI Customer Service Chatbot](#7-ai-customer-service-chatbot)
8. [Admin Portal (Full CRUD + Auth)](#8-admin-portal-full-crud--auth)
9. [Image Upload Feature](#9-image-upload-feature)
10. [Page Loader (Fire Animation)](#10-page-loader-fire-animation)
11. [Animations & Interactions](#11-animations--interactions)
12. [Mobile Optimization](#12-mobile-optimization)
13. [Build & Deploy](#13-build--deploy)
14. [File-by-File Build Checklist](#14-file-by-file-build-checklist)

---

## 1. Brand Identity Swap Guide

Before building, define the new brand. Replace every instance of these placeholders:

| Placeholder | Fogo de Chão (reference) | Your Brand |
|---|---|---|
| `{BRAND_NAME}` | Fogo de Chão | ___ |
| `{BRAND_TAGLINE}` | Rodizio Brasileño | ___ |
| `{BRAND_TYPE}` | Brazilian steakhouse / rodizio | ___ |
| `{CITY}` | Santa Cruz de la Sierra | ___ |
| `{COUNTRY}` | Bolivia | ___ |
| `{ADDRESS}` | Boulevard Gastronómico, Ventura Mall... | ___ |
| `{PHONE}` | +591 3 333 4444 | ___ |
| `{WHATSAPP}` | +591 700 00000 | ___ |
| `{EMAIL}` | reservas@fogodechao.bo | ___ |
| `{INSTAGRAM}` | https://instagram.com/fogodechao.bo | ___ |
| `{PRIMARY_COLOR}` | Gold (oklch 0.82 0.13 75) | ___ |
| `{ACCENT_COLOR}` | Ember/fire (oklch 0.58 0.19 38) | ___ |
| `{BG_COLOR}` | Charcoal (oklch 0.16 0.012 50) | ___ |
| `{TEXT_COLOR}` | Cream (oklch 0.96 0.015 60) | ___ |
| `{BOT_NAME}` | Marvin | ___ |
| `{BOT_ROLE}` | el recepcionista AI | ___ |
| `{ADMIN_USERNAME}` | Username123! | ___ |
| `{ADMIN_PASSWORD}` | Password123! | ___ |
| `{FONT_DISPLAY}` | Playfair Display | ___ |
| `{FONT_SERIF}` | Cormorant Garamond | ___ |
| `{FONT_SANS}` | Inter | ___ |

### Color System
The reference uses a dark + gold + ember luxury palette. For the new brand, choose a primary + accent + background + text combination. Map them to the same CSS custom properties (see Section 5). The design works with ANY 4-color palette (e.g., navy + copper + cream, or forest green + bronze + ivory).

### Logo
- Place the brand logo (white version for dark backgrounds) at `public/brand/logo-white.png`
- Place a gold-tinted version at `public/brand/logo-gold.png`
- Use in: navbar, footer, page loader, admin sidebar, admin login

### Media
- Hero video (mobile): `public/videos/hero-mobile.mp4` (portrait 9:16, ~2MB)
- Hero video (desktop): `public/videos/hero-desktop.mp4` (landscape 16:9, ~7MB)
- Poster frames: `public/videos/hero-mobile-poster.jpg`, `public/videos/hero-desktop-poster.jpg`
- Video showcase clips: `public/videos/showcase-1.mp4` ... `showcase-5.mp4` (~10-20MB each)
- Gallery/Instagram images: sourced via image search or uploaded via admin

---

## 2. Technology Stack

```
Next.js 16 (App Router, Turbopack)
TypeScript 5 (strict)
Tailwind CSS 4 (@import "tailwindcss" + @theme inline)
shadcn/ui (New York style, all components in src/components/ui/)
Prisma ORM (SQLite, file:./db/custom.db)
Framer Motion (animations)
lucide-react (icons)
z-ai-web-dev-sdk (AI chatbot backend only)
```

### Key Config
- `next.config.ts`: `output: "standalone"`, `serverExternalPackages: ["@prisma/client"]`, `typescript.ignoreBuildErrors: true`, `reactStrictMode: false`
- `src/lib/db.ts`: PrismaClient with `log: ['error']` (NOT `['query']` — causes OOM)
- `src/app/layout.tsx`: loads 3 Google fonts, renders `<PageLoader />` + `<ChatWidget />` globally

---

## 3. Project Structure

```
prisma/
  schema.prisma          # all models (see Section 4)
  seed.ts                # seeds all content + settings + admin creds
src/
  app/
    layout.tsx           # root layout (fonts, PageLoader, ChatWidget, Toaster)
    page.tsx             # public homepage (server component, ISR revalidate=60)
    globals.css          # theme tokens + all custom animations
    admin/
      login/             # login page + layout (redirects if authed)
      (dashboard)/       # auth-gated layout + all CRUD pages
    api/
      admin/             # auth, CRUD routes, upload, settings, check
      chat/              # AI chatbot backend
      reservations/      # public reservation POST/GET
  components/
    site/                # all public-facing components (16 files)
    admin/               # admin shell, hooks, image upload, dialogs
    ui/                  # shadcn/ui components
  lib/
    db.ts                # Prisma client (singleton, error-only logging)
    content.ts           # server-side data loaders (getPublicSiteData)
    admin-auth.ts        # cookie-based auth (SHA-256, constant-time)
    admin-errors.ts      # unified Prisma error handler
    utils.ts             # cn() helper
public/
  brand/                 # logo files
  videos/                # hero + showcase videos + posters
  uploads/               # admin-uploaded images (runtime)
```

---

## 4. Database Schema (Prisma)

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}

// Public reservations (created via the website form)
model Reservation {
  id        String   @id @default(cuid())
  name      String
  email     String
  phone     String
  date      String
  time      String
  guests    Int
  occasion  String?
  notes     String?
  status    String   @default("pending") // pending | confirmed | cancelled
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model ContactMessage {
  id        String   @id @default(cuid())
  name      String
  email     String
  message   String
  createdAt DateTime @default(now())
}

// Content models (each supports order + visible toggle for admin control)
model MeatCut {
  id        String   @id @default(cuid())
  name      String
  origin    String
  desc      String
  img       String
  order     Int      @default(0)
  visible   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model GalleryItem {
  id        String   @id @default(cuid())
  src       String
  tag       String
  span      String   @default("normal") // tall | wide | normal
  order     Int      @default(0)
  visible   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Testimonial {
  id        String   @id @default(cuid())
  quote     String
  name      String
  role      String
  rating    Int      @default(5)
  order     Int      @default(0)
  visible   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model PricingTier {
  id        String   @id @default(cuid())
  name      String
  price     String
  per       String
  hours     String
  features  String   // JSON-encoded string array
  featured  Boolean  @default(false)
  order     Int      @default(0)
  visible   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model VideoShowcase {
  id        String   @id @default(cuid())
  title     String
  src       String
  poster    String
  desc      String?
  order     Int      @default(0)
  visible   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

// Key-value store for ALL editable site text
model SiteSetting {
  id        String   @id @default(cuid())
  key       String   @unique
  value     String
  updatedAt DateTime @updatedAt
}

model AdminUser {
  id        String   @id @default(cuid())
  username  String   @unique
  password  String   // stored in SiteSetting, hashed for cookie
  createdAt DateTime @default(now())
}
```

### Seed Data
Create `prisma/seed.ts` that populates:
- **SiteSetting**: restaurant_name, tagline, city, country, address, map_query, phone, whatsapp, email, instagram, facebook, hours_lunch, hours_dinner, hours_bar, hours_monday, hero_headline, hero_sub, hero_desc, about_heading, google_rating, facebook_rating, happy_customers, admin_username, admin_password
- **MeatCut**: 6 sample items (name, origin, desc, img, order)
- **GalleryItem**: 10-23 items (src, tag, span, order)
- **Testimonial**: 3-4 reviews (quote, name, role, rating, order)
- **PricingTier**: 3 tiers (lunch/dinner/market-table, with features as JSON array, one featured)
- **VideoShowcase**: 5 videos (title, src, poster, desc, order)

---

## 5. Theme & Design System

### `globals.css` — CSS Custom Properties

```css
@import "tailwindcss";
@import "tw-animate-css";
@custom-variant dark (&:is(.dark *));

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-inter);
  --font-display: var(--font-playfair);
  --font-serif: var(--font-cormorant);
  --color-gold: var(--gold);
  --color-ember: var(--ember);
  --color-charcoal: var(--charcoal);
  --color-cream: var(--cream);
  /* ...map all shadcn tokens */
}

:root {
  --radius: 0.5rem;
  --background: oklch(0.16 0.012 50);    /* deep charcoal */
  --foreground: oklch(0.96 0.015 60);    /* warm cream */
  --card: oklch(0.20 0.014 50);
  --primary: oklch(0.82 0.13 75);        /* gold */
  --primary-foreground: oklch(0.16 0.012 50);
  --gold: oklch(0.82 0.13 75);
  --ember: oklch(0.58 0.19 38);
  --charcoal: oklch(0.14 0.012 50);
  --cream: oklch(0.96 0.015 60);
  /* ...border, input, muted, accent, etc. */
}
```

### Custom Utility Classes
```css
.text-gold-gradient { /* gradient clip text */
  background: linear-gradient(135deg, lighter-primary, primary, lighter-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.ember-glow { box-shadow: 0 0 60px -15px accent-color-50; }
.gold-divider { height: 1px; background: linear-gradient(90deg, transparent, primary, transparent); }
.grain::after { /* SVG noise texture overlay */ }
.vertical-text { writing-mode: vertical-rl; text-orientation: mixed; }

/* Keyframe animations */
@keyframes kenburns { /* 20s slow zoom for backgrounds */ }
@keyframes flicker { 0%,100%{opacity:1} 50%{opacity:0.85} }
@keyframes marquee { 0%{translateX(0)} 100%{translateX(-50%)} }
@keyframes spin-slow { 30s linear infinite rotate }
@keyframes float { 5s ease-in-out infinite translateY }
@keyframes glow-pulse { 3s ease-in-out infinite box-shadow }
@keyframes shimmer { 3s linear infinite background-position }
@keyframes loader-fade { 0%,70%{opacity:1} 100%{opacity:0;visibility:hidden} }
@keyframes reveal-clip { inset(0 0 100% 0) → inset(0 0 0 0) }
```

### Fonts (`layout.tsx`)
```ts
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
// Map: --font-inter (body), --font-playfair (display headings), --font-cormorant (serif italics)
```

---

## 6. Public Website Sections (in order)

The homepage (`src/app/page.tsx`) is a **server component** that calls `getPublicSiteData()` (fetches all visible content from DB) and passes data as props to client components. `export const revalidate = 60` for ISR.

### Section order:
1. **Navbar** — sticky, transparent→solid on scroll, mobile drawer, logo + nav links + "Reservar" CTA
2. **Hero** — full-screen video (mobile: portrait 9:16, desktop: landscape 16:9 via two `<video>` tags with `lg:hidden`/`hidden lg:block`), `object-cover object-center`. NO copy overlay on first screen. Copy (headline, subtitle, description, CTAs, stats) in a separate section BELOW the video on solid background. Animated counters for stats.
3. **About/Tradition** — image collage (2×2 grid, responsive heights) + story text + feature pills + floating badge
4. **Experience** — the rodizio ritual explained with green/red token visualization + 4 numbered step cards
5. **Cuts** — DB-driven grid of meat cut cards (image, origin tag, name, description, hover flame). Image scales on hover, reveal-on-load clip animation.
6. **QuoteBanner** — full-width proverb over a fire image background with gradient overlay
7. **VideoShowcase** — main video player (autoplay/loop/muted, play/pause, mute toggle) + thumbnail selector strip. `key={current.id}` on video for instant switching.
8. **MarketTable** — image + checklist of gourmet items (2-column grid)
9. **InstagramFeed** — dual-row marquee carousel of Instagram-style post cards (image + caption + likes + heart), pause-on-hover, fade edges, stats bar
10. **Gallery** — DB-driven masonry grid (tall/wide/normal spans) with lightbox modal
11. **Pricing** — 3 tiers (one featured with gold border + ember glow), features list with checkmarks
12. **Testimonials** — 3 review cards with star ratings + aggregate stats bar
13. **Reservations** — full booking form (name, email, phone, date, time, guests, occasion, notes) with success state. POSTs to `/api/reservations`.
14. **Location** — dark-themed Google Map embed (uses `map_query` setting) + hours/contact cards + WhatsApp/Call buttons
15. **Footer** — logo, links, contact info, social icons, copyright, admin link

### Key patterns:
- All sections read from DB via the `settings` / `cuts` / `gallery` / etc. props
- Section padding: `py-14 md:py-24 lg:py-32` (mobile-optimized, not 96px on mobile)
- Headings: `font-display text-4xl md:text-5xl lg:text-6xl` with `.text-gold-gradient italic` on the last word
- Eyebrow labels: `text-[11px] tracking-[0.4em] uppercase text-gold` flanked by `h-px w-10 bg-gold/60` dividers
- Framer Motion: `initial`/`whileInView` with `viewport={{ once: true }}` and staggered delays

---

## 7. AI Customer Service Chatbot

A floating chat widget on ALL pages (rendered in `layout.tsx`) powered by `z-ai-web-dev-sdk`.

### Backend: `src/app/api/chat/route.ts`
- Uses `z-ai-web-dev-sdk` (server-side only)
- Builds a system prompt with **live DB data** (fetches SiteSetting for hours, location, pricing, etc.)
- Persona: `{BOT_NAME}`, the `{BOT_ROLE}` of `{BRAND_NAME}` — warm, concise, Spanish-speaking
- Knows: hours, location, menu, pricing, the experience, booking help
- When user wants to book: collects party size + date/time, then directs to the reservation form or phone
- Caps conversation to last 12 messages, hard-caps each message to 2000 chars
- Reuses a single SDK instance across requests
- Returns `{ ok: true, reply: "..." }`

### Frontend: `src/components/site/chat-widget.tsx`
- Floating gold-to-accent gradient button (bottom-right, z-70), springs in after 1.5s
- Unread pulse indicator after 6s if unopened
- Click opens chat panel (full-width on mobile, 400px on desktop):
  - Header: bot avatar (flame icon in gradient circle), name, "online" status with green pulse
  - Message area: auto-scroll, user bubbles (gold, right-aligned), bot bubbles (card bg, left-aligned, flame avatar)
  - Animated typing indicator (3 bouncing dots)
  - 5 quick-prompt buttons (shown only at conversation start)
  - Input field + send button
  - Graceful error fallback with phone number
- Greeting message: `"¡Hola! 🔥 Soy {BOT_NAME}, {BOT_ROLE} de {BRAND_NAME}..."`

### Integration
```tsx
// layout.tsx
import { ChatWidget } from "@/components/site/chat-widget";
// ...in body:
<PageLoader />
{children}
<ChatWidget />
<Toaster />
```

---

## 8. Admin Portal (Full CRUD + Auth)

### Auth System: `src/lib/admin-auth.ts`
- Cookie-based, password stored in `SiteSetting` key `admin_password`
- Username stored in `SiteSetting` key `admin_username`
- Cookie value = `SHA-256(username + ":" + password)` — not plaintext, not forgeable
- `deriveCookieValue(username, password)`, `validateAdminCredentials(username, password)`
- `isAdminLoggedIn(req)` — for API routes (reads cookie header)
- `requireAdmin()` — for server components/layouts (uses `next/headers` cookies())
- Constant-time comparison via `crypto.timingSafeEqual`
- Cookie: httpOnly, sameSite:lax, secure in production, 7-day maxAge

### Auth API: `src/app/api/admin/auth/route.ts`
- `POST { username, password }` → validates, sets cookie, returns `{ ok: true }`
- `DELETE` → clears cookie (logout)
- 400 if missing fields, 401 if wrong credentials

### Route Groups:
- `/admin/login` — `login/layout.tsx` redirects to `/admin` if already authed
- `/admin/(dashboard)/` — `(dashboard)/layout.tsx` redirects to `/admin/login` if NOT authed, renders `<AdminShell>`

### Admin Shell: `src/components/admin/admin-shell.tsx`
- Desktop: fixed 256px sidebar with logo, nav links (Dashboard, Reservations, Cuts, Gallery, Testimonials, Pricing, Videos, Settings), "Ver sitio" link, logout button
- Mobile: sticky top bar with hamburger → Sheet drawer (same nav)
- Active nav item: gold bg + border + animated dot (`motion.span` with `layoutId`)
- Nav items: `{ href, label, icon }` with lucide icons

### Login Page: `src/app/admin/login/page.tsx`
- Centered card with brand logo, username field (User icon), password field (Lock icon + show/hide toggle), "Ingresar" button
- Ambient glow background, Framer Motion entrance
- On submit: POST to `/api/admin/auth`, toast on success/failure, redirect to `/admin`

### Dashboard: `src/app/admin/(dashboard)/page.tsx`
- Fetches stats from multiple API routes in parallel (Promise.all)
- 7 stat cards (total/pending/confirmed/today reservations, cuts/gallery/testimonials counts) in 2×3/4 grid
- Recent reservations table (last 5, scrollable on mobile)
- Quick-link buttons to each section
- "Sistema en línea" pulse indicator
- Staggered card entrance via Framer Motion `fadeUp` variants

### CRUD Pages (one per content type):
Each follows the same pattern (`cuts/page.tsx` is the template):
1. `useAdminResource<T>("resource-name")` hook → `{ items, loading, create, update, remove }`
2. `PageHeader` with "Nuevo" button
3. Loading state: skeleton grid (`animate-pulse`)
4. Empty state: `EmptyState` card
5. Item grid: cards with image, badges, edit + delete icon buttons (with `aria-label`)
6. Form `Dialog`: all fields including `<ImageUpload>` for image fields, `<Switch>` for visible, number input for order. Submit calls create/update, toast, closes.
7. `<ConfirmDeleteDialog>` for safe deletion

**Pages**: cuts, gallery, testimonials, pricing (features as multi-line → array), videos (poster via ImageUpload)

### Reservations Page (special):
- Table view with 8 columns, `overflow-x-auto` + `min-w-[700px]` for mobile scroll
- Filters: search input (name/email/phone) + status dropdown
- Actions per row: view details (eye), confirm (check), cancel (x), delete (trash)
- Detail dialog with all fields
- CSV export (Blob + download, BOM for Excel UTF-8)

### Settings Page:
- Grouped form (General, Contact, Hours, Hero, Ratings, Seguridad)
- Loads all settings via GET (admin_password + admin_username REDACTED)
- Save via PUT (allowlist of keys, blank password/username = keep current)
- Username + password fields in Seguridad section (`type="password"`)

### CRUD API Route Pattern (replicate per resource):
```
src/app/api/admin/{resource}/route.ts        — GET (list all) + POST (create)
src/app/api/admin/{resource}/[id]/route.ts   — PATCH (update) + DELETE
```
Each route:
1. `isAdminLoggedIn(req)` → 401 if not authed
2. try/catch with `handleRouteError` (P2025 → 404)
3. Input validation (required fields, typeof checks, `.slice()` length limits, `Number.isFinite`)
4. Returns `{ ok: true, data: record }`

### Settings API: `src/app/api/admin/settings/route.ts`
- GET: returns all settings EXCEPT `admin_password` + `admin_username` (REDACTED_KEYS)
- PUT: accepts allowlist of keys only, skips empty username/password

### Generic CRUD Hook: `src/components/admin/use-admin-resource.ts`
- Fetches list, exposes `create`, `update`, `remove`, `refresh`
- Optimistic UI updates (adds/updates/removes from local state immediately)

### Shared UI: `src/components/admin/`
- `page-bits.tsx` — PageHeader + EmptyState
- `confirm-delete-dialog.tsx` — red-themed delete confirmation
- `image-upload.tsx` — see Section 9

### Security Checklist:
- [ ] Every admin API route calls `isAdminLoggedIn(req)` → 401
- [ ] Cookie value is SHA-256(username:password), not plaintext
- [ ] Cookie: httpOnly, sameSite:lax, secure in prod, 7-day expiry
- [ ] settings GET never returns admin_password/admin_username
- [ ] settings PUT enforces key allowlist
- [ ] All Prisma calls in try/catch with handleRouteError
- [ ] Input validation: required fields, typeof, .slice() limits, Number.isFinite
- [ ] All icon-only buttons have aria-label
- [ ] Password fields use type="password"

---

## 9. Image Upload Feature

### API: `src/app/api/admin/upload/route.ts`
- Auth-gated (`isAdminLoggedIn`)
- Accepts FormData with `file` field
- Validates type (jpeg/png/webp/gif), size (8MB max)
- Saves to `public/uploads/` with sanitized filename (lowercase, hyphenated, timestamp-suffixed)
- Returns `{ ok: true, url: "/uploads/filename.jpg" }`

### Component: `src/components/admin/image-upload.tsx`
- Dual-mode field: "URL" tab (paste link) + "Subir" tab (file picker)
- Live preview with remove button
- Instagram-paste hint in URL placeholder
- Upload progress + success/error states
- Used in all CRUD forms wherever an image URL is needed (cuts, gallery, videos poster)

---

## 10. Page Loader (Fire Animation)

### `src/components/site/page-loader.tsx`
A canvas-based realistic fire particle system shown for ~2.8s on page load:

- **Canvas** fills the screen behind the logo
- **Embers**: small glowing orange-red particles (HSL hue 20-45) spawning at bottom-center, rising with drift, flickering via sin wave, shadow-blur glow, life ~80-140 frames
- **Sparks**: bright white-yellow fast particles, short life (~40-70 frames), high shadow blur
- **Smoke**: large dark-gray semi-transparent circles, drift up, expand (1+1.8×life), fade slowly (~160-240 frames, max 12% opacity)
- **Fire glow**: flickering radial gradient at source (orange→red→transparent), pulses with sin + random noise
- **Secondary glow**: warm gold radial gradient beneath the logo
- Particle cap at 400 for performance
- Center: brand logo (white version) with rotating decorative rings + warm drop-shadow
- Tagline: "Encendiendo el fuego" (or brand equivalent)
- Loading bar: 2s gradient sweep
- Cleanup: cancelAnimationFrame + removeEventListener on unmount

### Integration
```tsx
// layout.tsx
import { PageLoader } from "@/components/site/page-loader";
// In <body>:
<PageLoader />  {children}  <ChatWidget />  <Toaster />
```

---

## 11. Animations & Interactions

### Framer Motion patterns used throughout:
- **Scroll reveals**: `initial={{ opacity: 0, y: 30 }}` + `whileInView={{ opacity: 1, y: 0 }}` + `viewport={{ once: true }}`
- **Staggered children**: `transition={{ delay: i * 0.12 }}` in `.map()`
- **Hero parallax**: `useScroll()` + `useTransform()` for opacity fade on scroll
- **Animated counters**: count up when scrolled into view (`useInView` + `animate()`)
- **Card hover lift**: `whileHover={{ y: -8 }}`
- **Image scale on hover**: `group-hover:scale-110` (CSS, 700ms)
- **3D tilt**: `.tilt-card` class with `perspective` + `rotateY/X` on hover
- **Spring entrances**: `transition={{ type: "spring", stiffness: 200, damping: 15 }}` for chat button
- **Layout animations**: `layoutId` for active nav dot

### CSS animations (in globals.css):
- `animate-kenburns` — 20s slow background zoom
- `animate-flicker` — flame opacity pulse
- `animate-marquee` / `animate-marquee-reverse` — Instagram carousel (translateX -50%, pause on hover)
- `animate-spin-slow` — 30s rotating rings
- `animate-float` — 5s vertical bob
- `glow-pulse` — 3s box-shadow pulse for CTAs
- `animate-shimmer` — gold line shimmer
- `animate-reveal-clip` — clip-path reveal for image entrances

### Interactive elements:
- All buttons have hover states (bg change, scale, glow)
- All clickable cards lift on hover
- Gallery lightbox with AnimatePresence scale-in/out
- Reservation form success state with spring-in checkmark
- Chat widget spring-open + typing dots

---

## 12. Mobile Optimization

### Critical mobile rules:
- **Section padding**: `py-14 md:py-24 lg:py-32` (NOT 96px on mobile — causes excessive scrolling)
- **Heading sizes**: `text-[clamp(2.5rem,11vw,7rem)]` (scales with viewport)
- **Grid columns**: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3` (stack on mobile)
- **Image heights**: `h-44 sm:h-60 lg:h-72` (smaller on mobile)
- **Admin tables**: `overflow-x-auto` + `min-w-[700px]` (horizontal scroll, not page overflow)
- **Admin dialogs**: `sm:max-w-lg` (use shadcn default `max-w-[calc(100%-2rem)]` on mobile)
- **Admin sidebar**: collapses to Sheet drawer on mobile (`lg:hidden` + hamburger)
- **Buttons**: `w-full sm:w-auto` (full-width on mobile, auto on desktop)
- **Stats grids**: `grid-cols-3 gap-4` on mobile (compact)
- **Touch targets**: minimum 44px (py-5/py-6 on buttons)

### Hero (mobile-specific):
- Full-screen video (`h-screen`, `object-cover`)
- No copy overlay on the video screen
- Copy in a separate section below on solid background
- Buttons stacked full-width

### Responsive breakpoints:
- `sm:` = 640px (large phone / small tablet)
- `md:` = 768px (tablet)
- `lg:` = 1024px (desktop — sidebar shows, mobile elements hide)
- `xl:` = 1280px (large desktop)

---

## 13. Build & Deploy

### Development
```bash
bun install
bun run db:push    # create SQLite DB from schema
bun run db:generate
bun run prisma/seed.ts   # seed all content
bun run dev        # starts on port 3000
bun run lint       # ESLint check
```

### Production Build
```bash
bun run build      # creates .next/standalone/
# Copy static + public:
cp -r .next/static .next/standalone/.next/
cp -r public .next/standalone/
# Run standalone:
DATABASE_URL="file:./db/custom.db" NODE_ENV=production node .next/standalone/server.js
```

### Important:
- `prisma/schema.prisma` uses `sqlite` — for production with concurrent writes, switch to PostgreSQL
- `next.config.ts` has `output: "standalone"` for serverless/Docker deployment
- `serverExternalPackages: ["@prisma/client"]` prevents Prisma bundling issues
- `db.ts` uses `log: ['error']` (NOT `['query']` — query logging causes OOM on low-memory servers)
- Dev server detachment: use `( nohup bun run dev </dev/null >>dev.log 2>&1 & disown )` in a subshell

---

## 14. File-by-File Build Checklist

Build in this order:

### Foundation
- [ ] `prisma/schema.prisma` — all 9 models
- [ ] `src/lib/db.ts` — Prisma singleton (log: ['error'])
- [ ] `src/lib/utils.ts` — cn() helper (shadcn default)
- [ ] `src/app/globals.css` — theme tokens + all custom animations
- [ ] `src/app/layout.tsx` — fonts, PageLoader, ChatWidget, Toaster
- [ ] `next.config.ts` — standalone, serverExternalPackages

### Content Layer
- [ ] `src/lib/content.ts` — getPublicSiteData(), static data (experience steps, market table items, static images)
- [ ] `src/lib/admin-auth.ts` — SHA-256 cookie auth
- [ ] `src/lib/admin-errors.ts` — handleRouteError
- [ ] `prisma/seed.ts` — all content + settings + admin creds

### Public Components (build in order)
- [ ] `src/components/site/page-loader.tsx` — fire canvas animation
- [ ] `src/components/site/counter.tsx` — animated number counter
- [ ] `src/components/site/parallax.tsx` — scroll parallax wrapper
- [ ] `src/components/site/navbar.tsx` — sticky nav + mobile drawer
- [ ] `src/components/site/hero.tsx` — dual video (mobile/desktop) + copy section below
- [ ] `src/components/site/about.tsx` — image collage + story
- [ ] `src/components/site/experience.tsx` — ritual steps + token viz
- [ ] `src/components/site/cuts.tsx` — DB-driven meat cards
- [ ] `src/components/site/quote-banner.tsx` — proverb over fire bg
- [ ] `src/components/site/video-showcase.tsx` — video player + thumbnails
- [ ] `src/components/site/market-table.tsx` — gourmet checklist
- [ ] `src/components/site/instagram-feed.tsx` — dual marquee carousel
- [ ] `src/components/site/gallery.tsx` — masonry + lightbox
- [ ] `src/components/site/pricing.tsx` — 3 tiers, one featured
- [ ] `src/components/site/testimonials.tsx` — review cards + stats
- [ ] `src/components/site/reservations.tsx` — booking form + success state
- [ ] `src/components/site/location.tsx` — map embed + contact cards
- [ ] `src/components/site/footer.tsx` — logo, links, social, admin link
- [ ] `src/components/site/chat-widget.tsx` — AI chatbot floating widget

### Public API
- [ ] `src/app/api/reservations/route.ts` — POST (create) + GET (list)
- [ ] `src/app/api/chat/route.ts` — AI chatbot (z-ai-web-dev-sdk)

### Admin Components
- [ ] `src/components/admin/use-admin-resource.ts` — generic CRUD hook
- [ ] `src/components/admin/page-bits.tsx` — PageHeader + EmptyState
- [ ] `src/components/admin/confirm-delete-dialog.tsx`
- [ ] `src/components/admin/image-upload.tsx` — URL/upload dual-mode
- [ ] `src/components/admin/admin-shell.tsx` — sidebar + mobile drawer

### Admin Pages
- [ ] `src/app/admin/login/layout.tsx` — redirect if authed
- [ ] `src/app/admin/login/page.tsx` — username + password form
- [ ] `src/app/admin/(dashboard)/layout.tsx` — auth gate + shell
- [ ] `src/app/admin/(dashboard)/page.tsx` — dashboard with stats
- [ ] `src/app/admin/(dashboard)/reservations/page.tsx` — table + filters + CSV
- [ ] `src/app/admin/(dashboard)/cuts/page.tsx` — CRUD (template for others)
- [ ] `src/app/admin/(dashboard)/gallery/page.tsx` — CRUD
- [ ] `src/app/admin/(dashboard)/testimonials/page.tsx` — CRUD
- [ ] `src/app/admin/(dashboard)/pricing/page.tsx` — CRUD (features as array)
- [ ] `src/app/admin/(dashboard)/videos/page.tsx` — CRUD (poster via ImageUpload)
- [ ] `src/app/admin/(dashboard)/settings/page.tsx` — grouped settings form

### Admin API Routes (each: collection route + [id] route)
- [ ] `src/app/api/admin/auth/route.ts` — POST login / DELETE logout
- [ ] `src/app/api/admin/check/route.ts` — GET auth status
- [ ] `src/app/api/admin/upload/route.ts` — file upload
- [ ] `src/app/api/admin/settings/route.ts` — GET (redacted) / PUT (allowlist)
- [ ] `src/app/api/admin/reservations/route.ts` + `[id]/route.ts`
- [ ] `src/app/api/admin/cuts/route.ts` + `[id]/route.ts`
- [ ] `src/app/api/admin/gallery/route.ts` + `[id]/route.ts`
- [ ] `src/app/api/admin/testimonials/route.ts` + `[id]/route.ts`
- [ ] `src/app/api/admin/pricing/route.ts` + `[id]/route.ts`
- [ ] `src/app/api/admin/videos/route.ts` + `[id]/route.ts`

### Public Assets
- [ ] `public/brand/logo-white.png` — white logo for dark bg
- [ ] `public/brand/logo-gold.png` — gold-tinted logo
- [ ] `public/videos/hero-mobile.mp4` — portrait 9:16
- [ ] `public/videos/hero-mobile-poster.jpg`
- [ ] `public/videos/hero-desktop.mp4` — landscape 16:9
- [ ] `public/videos/hero-desktop-poster.jpg`
- [ ] `public/videos/showcase-1.mp4` ... `showcase-5.mp4`
- [ ] `public/uploads/` — directory for admin-uploaded images (create empty)

### Final Page Assembly
- [ ] `src/app/page.tsx` — server component, imports all sections, `revalidate = 60`

---

## Final Notes for the Coding Agent

1. **Replace ALL brand content** — name, tagline, copy, hours, location, phone, email, social links, colors, fonts, logo, videos, images. Use the placeholder table in Section 1.

2. **Keep the architecture identical** — same file structure, same component patterns, same API route patterns, same auth system, same DB schema. This ensures all features work.

3. **The AI chatbot** must use `z-ai-web-dev-sdk` (server-side only). The system prompt should be built with live DB data so admin edits reflect immediately. The bot name and role come from the brand identity.

4. **The admin portal** is the most complex part — follow the security checklist exactly. Every API route must verify auth. Passwords must never be returned in API responses.

5. **Mobile optimization** is critical — use the responsive patterns in Section 12. Test at 390px viewport.

6. **The fire loader** uses HTML5 canvas — no external libraries. The particle system (embers, sparks, smoke, glow) is pure JavaScript + Canvas 2D API.

7. **ISR (`revalidate = 60`)** on the homepage ensures admin edits appear within 60 seconds on the public site.

8. **Test end-to-end**: create a reservation via the form → verify it appears in admin → edit a cut in admin → verify it appears on the public site → test the chatbot → test login with the credentials.

---

*This master prompt documents the complete architecture of a production-grade luxury restaurant website with 15 public sections, a full admin portal (8 CRUD pages + auth + image upload), an AI chatbot, a fire animation loader, and full mobile optimization. Hand it to any capable coding agent with your brand identity details to recreate the entire site.*
