# Master Prompt — 3 Premium Website Features

> **Hand-off document for a coding agent.** This prompt contains everything needed to replicate three production-grade features from a luxury restaurant website (Fogo de Chão Bolivia). Each feature is self-contained with: schema, API routes, components, styling, and behavior specs.
>
> Copy the relevant section(s) into your agent and it can build the feature in a similar Next.js project.

---

## Table of Contents

1. [Feature 1 — Video Showcase Section](#feature-1--video-showcase-section)
2. [Feature 2 — Full Admin Portal (Auth + CRUD + Image Upload)](#feature-2--full-admin-portal-auth--crud--image-upload)
3. [Feature 3 — "Follow Us" Instagram Marquee Carousel](#feature-3--follow-us-instagram-marquee-carousel)
4. [Shared Foundation (applies to all 3)](#shared-foundation-applies-to-all-3)

---

## Shared Foundation (applies to all 3)

### Assumed Stack
- **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS 4**
- **shadcn/ui** component library (New York style) — `@/components/ui/*`
- **Prisma ORM** with SQLite (`import { db } from "@/lib/db"`)
- **Framer Motion** for animations (`import { motion } from "framer-motion"`)
- **lucide-react** for icons

### Theme Tokens (dark + gold luxury)
Define these CSS custom properties in `globals.css` so all components share the palette:
```css
:root {
  --background: oklch(0.16 0.012 50);   /* deep charcoal */
  --foreground: oklch(0.96 0.015 60);   /* warm cream */
  --card: oklch(0.20 0.014 50);
  --gold: oklch(0.82 0.13 75);          /* primary gold accent */
  --ember: oklch(0.58 0.19 38);         /* fire ember accent */
  --charcoal: oklch(0.14 0.012 50);
  --cream: oklch(0.96 0.015 60);
}
```
Map them in `@theme inline` so Tailwind generates `bg-charcoal`, `text-gold`, `text-cream`, `bg-ember`, `border-gold/30`, etc.

### Reusable utility classes (in globals.css)
```css
/* Gold gradient text */
.text-gold-gradient {
  background: linear-gradient(135deg, oklch(0.88 0.14 80), oklch(0.72 0.15 65), oklch(0.85 0.12 85));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Ember glow box-shadow */
.ember-glow { box-shadow: 0 0 60px -15px oklch(0.58 0.19 38 / 0.5); }

/* Thin gold divider line */
.gold-divider { height: 1px; background: linear-gradient(90deg, transparent, var(--gold), transparent); }

/* Flame flicker */
@keyframes flicker { 0%, 100% { opacity: 1; } 50% { opacity: 0.85; } }
.animate-flicker { animation: flicker 4s ease-in-out infinite; }
```

### Fonts
```ts
// layout.tsx
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], weight: ["400","500","600","700","800","900"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300","400","500","600","700"] });
// Map in @theme inline: --font-sans, --font-display (playfair), --font-serif (cormorant)
```
Usage: `font-display` for big headings, `font-serif italic` for elegant quotes, `font-sans` for body.

---

## Feature 1 — Video Showcase Section

A premium video reel: one large autoplaying video player with custom controls, plus a row of thumbnail selectors. Videos switch instantly when a thumbnail is clicked. Used to showcase restaurant/grilling footage.

### 1.1 Prisma Schema
```prisma
model VideoShowcase {
  id        String   @id @default(cuid())
  title     String
  src       String              // path like "/videos/grill-1.mp4" or full URL
  poster    String              // image URL shown before/while video loads
  desc      String?
  order     Int      @default(0)
  visible   Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### 1.2 Data fetching (server component)
The public page fetches visible videos and passes them to the client component:
```tsx
// in your page.tsx (server component)
import { db } from "@/lib/db";
export const revalidate = 60; // ISR — admin edits appear within 60s

export default async function Page() {
  const videos = await db.videoShowcase.findMany({
    where: { visible: true },
    orderBy: { order: "asc" },
  });
  return <VideoShowcaseSection videos={videos} />;
}
```

### 1.3 The Component (`src/components/site/video-showcase.tsx`)
Full component — copy verbatim, adjust class names to your theme if needed:

```tsx
"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import type { VideoShowcase } from "@prisma/client";

export function VideoShowcaseSection({ videos }: { videos: VideoShowcase[] }) {
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const mainRef = useRef<HTMLVideoElement>(null);

  const current = videos[active];

  const togglePlay = () => {
    const v = mainRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); }
    else { v.pause(); setPlaying(false); }
  };

  const toggleMute = () => {
    const v = mainRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const selectVideo = (i: number) => {
    setActive(i);
    setPlaying(true);
  };

  if (!current) return null;

  return (
    <section id="videos" className="relative py-24 md:py-32 overflow-hidden bg-charcoal">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 h-96 w-96 rounded-full bg-ember/8 blur-[140px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-5 relative">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="h-px w-10 bg-gold/60" />
            <span className="text-gold text-[11px] tracking-[0.4em] uppercase">En Movimiento</span>
            <span className="h-px w-10 bg-gold/60" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05]"
          >
            El fuego cobra <span className="text-gold-gradient italic">vida</span>
          </motion.h2>
        </div>

        {/* Main video player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-sm border border-gold/25 ember-glow group"
        >
          <video
            key={current.id}          // remounts when video changes → instant switch
            ref={mainRef}
            src={current.src}
            poster={current.poster}
            autoPlay loop muted={muted} playsInline
            className="w-full h-[60vh] md:h-[70vh] object-cover"
          />
          {/* Gradient overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/30 pointer-events-none" />

          {/* Top-left label badge */}
          <div className="absolute top-5 left-5 flex items-center gap-2 bg-charcoal/60 backdrop-blur-sm border border-gold/30 px-3.5 py-1.5 rounded-sm">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold">{current.title}</span>
          </div>

          {/* Center play/pause button — hidden while playing, appears on hover */}
          <button onClick={togglePlay} className="absolute inset-0 flex items-center justify-center group/play" aria-label={playing ? "Pausar" : "Reproducir"}>
            <span className={`flex h-20 w-20 items-center justify-center rounded-full bg-gold/15 backdrop-blur-md border border-gold/50 transition-all duration-500 ${playing ? "opacity-0 group-hover/play:opacity-100 scale-90 group-hover/play:scale-100" : "opacity-100 scale-100"}`}>
              {playing ? <Pause className="h-8 w-8 text-gold" fill="currentColor" /> : <Play className="h-8 w-8 text-gold ml-1" fill="currentColor" />}
            </span>
          </button>

          {/* Bottom bar: title + description + mute toggle */}
          <div className="absolute bottom-0 inset-x-0 p-5 md:p-7 flex items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl md:text-3xl text-cream">{current.title}</h3>
              {current.desc && <p className="text-cream/70 text-sm mt-1 max-w-md">{current.desc}</p>}
            </div>
            <button onClick={toggleMute} className="flex h-11 w-11 items-center justify-center rounded-full bg-charcoal/70 backdrop-blur-sm border border-gold/30 text-gold hover:bg-gold/15 transition-colors shrink-0" aria-label={muted ? "Activar sonido" : "Silenciar"}>
              {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
            </button>
          </div>
        </motion.div>

        {/* Thumbnail strip */}
        <div className="mt-5 grid grid-cols-2 md:grid-cols-5 gap-3">
          {videos.map((v, i) => (
            <motion.button
              key={v.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              onClick={() => selectVideo(i)}
              className={`relative overflow-hidden rounded-sm border transition-all duration-300 group/thumb ${
                i === active ? "border-gold/60 ring-1 ring-gold/30" : "border-gold/15 hover:border-gold/40 opacity-70 hover:opacity-100"
              }`}
            >
              <div className="relative h-24 md:h-28">
                <img src={v.poster} alt={v.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-charcoal/40 group-hover/thumb:bg-charcoal/20 transition-colors" />
                {i === active && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="h-9 w-9 rounded-full bg-gold/20 backdrop-blur-sm border border-gold/50 flex items-center justify-center">
                      <Play className="h-4 w-4 text-gold ml-0.5" fill="currentColor" />
                    </span>
                  </span>
                )}
              </div>
              <div className="px-3 py-2 text-left">
                <p className="text-[10px] tracking-[0.2em] uppercase text-gold/80 truncate">{v.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### 1.4 Key behaviors
- **`key={current.id}` on the `<video>`** — forces React to remount the element when the active video changes, so the new source loads instantly without needing manual `load()` calls.
- **`autoPlay loop muted playsInline`** — required for mobile autoplay to work. Muted starts on; user can unmute.
- **Play button visibility** — hidden while playing (opacity-0), revealed on hover via `group-hover/play`. Fully visible when paused.
- **Thumbnail active state** — gold ring + border highlight; inactive thumbnails dimmed to 70% opacity, full opacity on hover.
- **ISR (`revalidate = 60`)** — admin edits to videos appear on the public site within 60 seconds.

### 1.5 Where to put video files
Place `.mp4` files in `public/videos/` (e.g. `/videos/grill-1.mp4`). Store the path string in the `src` DB field. For external URLs, just store the full URL. Source free stock videos from **Pixabay** (`cdn.pixabay.com/video/...`) or **Mixkit** (`assets.mixkit.co/videos/...`) — both allow hotlinking.

---

## Feature 2 — Full Admin Portal (Auth + CRUD + Image Upload)

A complete admin dashboard with cookie-based auth, a sidebar shell, a dashboard with live stats, and full CRUD for multiple content types. Includes an image-upload feature so admins can upload files (e.g. their Instagram photos) instead of only pasting URLs.

### 2.1 Prisma Schema
```prisma
// Content models (each supports create/read/update/delete + visibility + ordering)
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
  span      String   @default("normal")  // "tall" | "wide" | "normal"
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
  features  String   // JSON-encoded string array: JSON.stringify(["A","B"])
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

// Key-value store for all editable site text (name, address, hours, hero copy, etc.)
model SiteSetting {
  id        String   @id @default(cuid())
  key       String   @unique
  value     String
  updatedAt DateTime @updatedAt
}
```

### 2.2 Auth System (SECURITY-CRITICAL)

**`src/lib/admin-auth.ts`** — cookie-based auth. The password is stored in `SiteSetting` key `admin_password`. The cookie stores `SHA-256(password)` (not the plaintext), verified server-side with constant-time comparison. Cookie presence alone is NOT sufficient — the value must match.

```ts
import { cookies } from "next/headers";
import { createHash, timingSafeEqual } from "crypto";
import { db } from "@/lib/db";

export const ADMIN_COOKIE = "admin_session";
export const ADMIN_PASSWORD_KEY = "admin_password";

async function getAdminPassword(): Promise<string | null> {
  const setting = await db.siteSetting.findUnique({ where: { key: ADMIN_PASSWORD_KEY } });
  return setting?.value ?? null;
}

// Deterministic, non-reversible cookie value derived from the password.
// Changing the password in DB invalidates all existing cookies automatically.
export function deriveCookieValue(password: string): string {
  return createHash("sha256").update(password, "utf8").digest("hex");
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) { timingSafeEqual(bufA, bufA); return false; }
  return timingSafeEqual(bufA, bufB);
}

function readAdminCookie(cookieHeader: string): string | null {
  for (const raw of cookieHeader.split(";")) {
    const c = raw.trim();
    if (c.startsWith(`${ADMIN_COOKIE}=`)) return decodeURIComponent(c.slice(ADMIN_COOKIE.length + 1));
  }
  return null;
}

// For API route handlers (uses req.headers cookie)
export async function isAdminLoggedIn(req: Request): Promise<boolean> {
  const cookieValue = readAdminCookie(req.headers.get("cookie") ?? "");
  if (!cookieValue) return false;
  const stored = await getAdminPassword();
  if (!stored) return false;
  return safeEqual(cookieValue, deriveCookieValue(stored));
}

// For server components / layouts (uses next/headers cookies())
export async function requireAdmin(): Promise<boolean> {
  const store = await cookies();
  const cookie = store.get(ADMIN_COOKIE);
  if (!cookie?.value) return false;
  const stored = await getAdminPassword();
  if (!stored) return false;
  return safeEqual(cookie.value, deriveCookieValue(stored));
}

export async function validateAdminPassword(candidate: string): Promise<boolean> {
  const stored = await getAdminPassword();
  if (!stored) return false;
  return safeEqual(candidate, stored);
}
```

**`src/app/api/admin/auth/route.ts`** — login (POST) + logout (DELETE):
```ts
import { NextRequest, NextResponse } from "next/server";
import { validateAdminPassword, ADMIN_COOKIE, deriveCookieValue } from "@/lib/admin-auth";

const SEVEN_DAYS = 60 * 60 * 24 * 7;

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
    secure: process.env.NODE_ENV === "production",
  };
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const password = body?.password;
  if (!password || typeof password !== "string") {
    return NextResponse.json({ ok: false, error: "Contraseña requerida" }, { status: 400 });
  }
  const valid = await validateAdminPassword(password);
  if (!valid) {
    return NextResponse.json({ ok: false, error: "Contraseña incorrecta" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, deriveCookieValue(password), cookieOptions(SEVEN_DAYS));
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, "", cookieOptions(0));
  return res;
}
```

**Route group layouts for auth gating:**

`src/app/admin/login/layout.tsx` — if already logged in, redirect to `/admin`:
```tsx
import { requireAdmin } from "@/lib/admin-auth";
import { redirect } from "next/navigation";
export default async function LoginLayout({ children }: { children: React.ReactNode }) {
  if (await requireAdmin()) redirect("/admin");
  return <>{children}</>;
}
```

`src/app/admin/(dashboard)/layout.tsx` — if NOT logged in, redirect to `/admin/login`:
```tsx
import { requireAdmin } from "@/lib/admin-auth";
import { redirect } from "next/navigation";
import { AdminShell } from "@/components/admin/admin-shell";
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!(await requireAdmin())) redirect("/admin/login");
  return <AdminShell>{children}</AdminShell>;
}
```
> **Note:** Using a route group `(dashboard)` means the URL is still `/admin/...` but the layout only wraps dashboard pages, not the login page.

### 2.3 Unified Error Handler
**`src/lib/admin-errors.ts`** — maps Prisma errors to clean HTTP responses:
```ts
import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";

export function handleRouteError(err: unknown, context = "admin") {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2025") {
      return NextResponse.json({ ok: false, error: "No encontrado" }, { status: 404 });
    }
    console.error(`[${context}] Prisma error:`, err.code, err.message);
    return NextResponse.json({ ok: false, error: "Error de base de datos" }, { status: 500 });
  }
  console.error(`[${context}] unexpected error:`, err);
  return NextResponse.json({ ok: false, error: "Error interno" }, { status: 500 });
}
```

### 2.4 CRUD API Route Pattern
**Every** admin API route (except `auth`) must:
1. Call `isAdminLoggedIn(req)` first → return 401 if false.
2. Wrap Prisma calls in try/catch using `handleRouteError`.
3. Validate input (required fields, types, reasonable length limits).
4. Return `{ ok: true, data: <record> }` on success.

**Collection route** (`src/app/api/admin/cuts/route.ts`) — GET (list all) + POST (create):
```ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const cuts = await db.meatCut.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json({ ok: true, data: cuts });
  } catch (err) { return handleRouteError(err, "admin/cuts"); }
}

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || !body.name || !body.origin || !body.desc || !body.img) {
    return NextResponse.json({ ok: false, error: "Faltan campos obligatorios" }, { status: 400 });
  }
  try {
    const b = body as Record<string, unknown>;
    const created = await db.meatCut.create({
      data: {
        name: String(b.name).slice(0, 200),
        origin: String(b.origin).slice(0, 200),
        desc: String(b.desc).slice(0, 2000),
        img: String(b.img).slice(0, 2048),
        order: Number.isFinite(Number(b.order)) ? Number(b.order) : 0,
        visible: b.visible !== undefined ? Boolean(b.visible) : true,
      },
    });
    return NextResponse.json({ ok: true, data: created });
  } catch (err) { return handleRouteError(err, "admin/cuts"); }
}
```

**Item route** (`src/app/api/admin/cuts/[id]/route.ts`) — PATCH (update) + DELETE:
```ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn } from "@/lib/admin-auth";
import { handleRouteError } from "@/lib/admin-errors";

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false, error: "Sin datos" }, { status: 400 });
  }
  const b = body as Record<string, unknown>;
  const data: Record<string, unknown> = {};
  if (typeof b.name === "string") data.name = b.name.slice(0, 200);
  if (typeof b.origin === "string") data.origin = b.origin.slice(0, 200);
  if (typeof b.desc === "string") data.desc = b.desc.slice(0, 2000);
  if (typeof b.img === "string") data.img = b.img.slice(0, 2048);
  if (typeof b.order === "number" && Number.isFinite(b.order)) data.order = b.order;
  if (typeof b.visible === "boolean") data.visible = b.visible;
  try {
    const updated = await db.meatCut.update({ where: { id }, data });
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) { return handleRouteError(err, "admin/cuts/[id]"); }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  try {
    await db.meatCut.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (err) { return handleRouteError(err, "admin/cuts/[id]"); }
}
```

> **Replicate this pattern** for each content type: `gallery`, `testimonials`, `pricing`, `videos`. Adjust the required fields and length limits per model. For `PricingTier`, the `features` field is stored as `JSON.stringify(string[])` — encode on create/update, `JSON.parse` on the public site.

### 2.5 Settings API (with password redaction)
**`src/app/api/admin/settings/route.ts`** — GET returns all settings EXCEPT `admin_password`; PUT accepts an allowlist of keys:
```ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isAdminLoggedIn, ADMIN_PASSWORD_KEY } from "@/lib/admin-auth";

const ALLOWED_KEYS = new Set([
  "restaurant_name","tagline","city","country","address","map_query",
  "phone","whatsapp","email","instagram","facebook",
  "hours_lunch","hours_dinner","hours_bar","hours_monday",
  "hero_headline","hero_sub","hero_desc","about_heading",
  "google_rating","facebook_rating","happy_customers",
  ADMIN_PASSWORD_KEY, // writable but never readable
]);
const REDACTED_KEYS = new Set([ADMIN_PASSWORD_KEY]);

export async function GET(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const settings = await db.siteSetting.findMany();
  const map: Record<string, string> = {};
  for (const s of settings) {
    if (REDACTED_KEYS.has(s.key)) continue;  // NEVER expose the password
    map[s.key] = s.value;
  }
  return NextResponse.json({ ok: true, data: map });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "Sin datos" }, { status: 400 });
  }
  const entries = Object.entries(body).filter(
    ([k, v]) => typeof k === "string" && ALLOWED_KEYS.has(k) && typeof v === "string"
  ) as [string, string][];
  // Skip empty password so user can keep existing one by leaving field blank
  const filtered = entries.filter(([k, v]) => !(k === ADMIN_PASSWORD_KEY && !v.trim()));
  try {
    for (const [key, value] of filtered) {
      await db.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });
    }
  } catch (err) {
    console.error("[admin/settings] PUT error:", err);
    return NextResponse.json({ ok: false, error: "Error al guardar" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
```

### 2.6 Image Upload API
**`src/app/api/admin/upload/route.ts`** — accepts a file via FormData, validates type/size, saves to `public/uploads/`, returns the URL:
```ts
import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import { existsSync } from "fs";
import path from "path";
import { isAdminLoggedIn } from "@/lib/admin-auth";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");
const MAX_FILE_SIZE = 8 * 1024 * 1024; // 8MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/jpg"];

export async function POST(req: NextRequest) {
  if (!(await isAdminLoggedIn(req))) {
    return NextResponse.json({ ok: false, error: "No autorizado." }, { status: 401 });
  }
  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No se recibió ningún archivo." }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ ok: false, error: `Tipo no permitido: ${file.type}. Use JPG, PNG, WEBP o GIF.` }, { status: 400 });
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ ok: false, error: `Archivo demasiado grande (${(file.size/1024/1024).toFixed(1)}MB). Máximo 8MB.` }, { status: 400 });
    }
    if (!existsSync(UPLOAD_DIR)) await mkdir(UPLOAD_DIR, { recursive: true });

    // Sanitize filename: lowercase, hyphenated, timestamp-suffixed
    const ext = path.extname(file.name).toLowerCase() || `.${file.type.split("/")[1]}`;
    const safeExt = [".jpg",".jpeg",".png",".webp",".gif"].includes(ext) ? ext : ".png";
    const base = file.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "imagen";
    const filename = `${base}-${Date.now()}${safeExt}`;

    const bytes = await file.arrayBuffer();
    await writeFile(path.join(UPLOAD_DIR, filename), Buffer.from(bytes));

    return NextResponse.json({ ok: true, url: `/uploads/${filename}`, filename, size: file.size, type: file.type });
  } catch (err) {
    console.error("[upload POST] error:", err);
    return NextResponse.json({ ok: false, error: "Error al subir el archivo." }, { status: 500 });
  }
}
```

### 2.7 Reusable Image Upload Component
**`src/components/admin/image-upload.tsx`** — dual-mode field: paste a URL **or** upload a file. Shows a live preview. Used inside all CRUD forms wherever an image URL is needed.

```tsx
"use client";

import * as React from "react";
import { Upload, Link as LinkIcon, X, Check, Loader2, ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  className?: string;
}

export function ImageUpload({ value, onChange, label = "Imagen", className }: ImageUploadProps) {
  const [mode, setMode] = React.useState<"url" | "upload">("url");
  const [uploading, setUploading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok || !data.ok) { setError(data.error || "Error al subir la imagen."); return; }
      onChange(data.url);
    } catch {
      setError("No se pudo conectar con el servidor.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-[0.2em] text-cream/55">{label}</span>
        <div className="flex items-center gap-1 text-[10px]">
          <button type="button" onClick={() => setMode("url")} className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-sm transition-colors", mode === "url" ? "bg-gold/15 text-gold" : "text-cream/50 hover:text-cream/80")}>
            <LinkIcon className="size-3" /> URL
          </button>
          <button type="button" onClick={() => setMode("upload")} className={cn("inline-flex items-center gap-1 px-2 py-1 rounded-sm transition-colors", mode === "upload" ? "bg-gold/15 text-gold" : "text-cream/50 hover:text-cream/80")}>
            <Upload className="size-3" /> Subir
          </button>
        </div>
      </div>

      {/* Preview or empty state */}
      {value ? (
        <div className="relative group rounded-sm overflow-hidden border border-gold/20 h-32 bg-charcoal/50">
          <img src={value} alt="Vista previa" className="h-full w-full object-cover" onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = "0.3"; }} />
          <button type="button" onClick={() => onChange("")} className="absolute top-1.5 right-1.5 size-6 rounded-full bg-charcoal/80 border border-gold/30 flex items-center justify-center text-gold hover:bg-red-900/60 hover:border-red-500/50 transition-colors" aria-label="Quitar imagen">
            <X className="size-3.5" />
          </button>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-charcoal/90 to-transparent p-1.5">
            <p className="text-[9px] text-cream/60 truncate font-mono">{value}</p>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-32 rounded-sm border border-dashed border-gold/20 bg-charcoal/30 text-cream/40">
          <ImageIcon className="size-6 mb-1.5" strokeWidth={1} />
          <span className="text-[10px] uppercase tracking-wider">Sin imagen</span>
        </div>
      )}

      {/* URL input OR file upload button */}
      {mode === "url" ? (
        <input type="url" value={value.startsWith("/uploads/") ? "" : value} onChange={(e) => onChange(e.target.value)} placeholder="https://... o pega el link de tu Instagram" className="w-full bg-charcoal/60 border border-gold/20 text-cream placeholder:text-cream/30 rounded-sm px-3 py-2 text-sm focus-visible:outline-none focus-visible:border-gold" />
      ) : (
        <div className="space-y-2">
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); e.target.value = ""; }} className="hidden" />
          <button type="button" onClick={() => inputRef.current?.click()} disabled={uploading} className="w-full inline-flex items-center justify-center gap-2 bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold rounded-sm px-3 py-2.5 text-sm font-medium transition-colors disabled:opacity-60">
            {uploading ? (<><Loader2 className="size-4 animate-spin" /> Subiendo...</>) : (<><Upload className="size-4" /> Elegir archivo</>)}
          </button>
          <p className="text-[10px] text-cream/40 text-center">JPG, PNG, WEBP o GIF · máximo 8MB</p>
        </div>
      )}

      {error && <p className="text-[11px] text-red-400 flex items-center gap-1.5"><X className="size-3" /> {error}</p>}
      {value && !error && mode === "upload" && value.startsWith("/uploads/") && (
        <p className="text-[11px] text-emerald-400 flex items-center gap-1.5"><Check className="size-3" /> Imagen subida correctamente</p>
      )}
    </div>
  );
}
```

### 2.8 Generic CRUD Hook
**`src/components/admin/use-admin-resource.ts`** — fetches a resource list and exposes `create`, `update`, `remove`, `refresh`. Used by every CRUD page:
```tsx
"use client";
import * as React from "react";

export function useAdminResource<T extends { id: string }>(resource: string) {
  const [items, setItems] = React.useState<T[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const refresh = React.useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await fetch(`/api/admin/${resource}`);
      const data = await res.json();
      if (!res.ok) { setError(data?.error ?? "Error al cargar"); setItems([]); }
      else setItems(data?.data ?? []);
    } catch { setError("Error de red"); }
    finally { setLoading(false); }
  }, [resource]);

  React.useEffect(() => { refresh(); }, [refresh]);

  const create = React.useCallback(async (body: unknown): Promise<boolean> => {
    const res = await fetch(`/api/admin/${resource}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) return false;
    const data = await res.json();
    setItems((prev) => [...prev, data.data as T]);
    return true;
  }, [resource]);

  const update = React.useCallback(async (id: string, body: unknown): Promise<boolean> => {
    const res = await fetch(`/api/admin/${resource}/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    if (!res.ok) return false;
    const data = await res.json();
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, ...data.data } : it)));
    return true;
  }, [resource]);

  const remove = React.useCallback(async (id: string): Promise<boolean> => {
    const res = await fetch(`/api/admin/${resource}/${id}`, { method: "DELETE" });
    if (!res.ok) return false;
    setItems((prev) => prev.filter((it) => it.id !== id));
    return true;
  }, [resource]);

  return { items, loading, error, refresh, create, update, remove };
}
```

### 2.9 Shared Admin UI Bits
**`src/components/admin/page-bits.tsx`** — page header + empty state:
```tsx
"use client";
import * as React from "react";

export function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-gold/70 mb-2">{eyebrow}</p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-cream tracking-wide">{title}</h1>
        {description && <p className="mt-1 text-sm text-cream/50">{description}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyState({ icon: Icon, title, description }: { icon: React.ElementType; title: string; description?: string }) {
  return (
    <div className="p-12 text-center text-cream/40 text-sm">
      <Icon className="size-10 mx-auto mb-3 opacity-50" />
      <div className="text-cream/60 font-medium">{title}</div>
      {description && <div className="mt-1 text-cream/40">{description}</div>}
    </div>
  );
}
```

**`src/components/admin/confirm-delete-dialog.tsx`** — reusable delete confirmation:
```tsx
"use client";
import * as React from "react";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

export function ConfirmDeleteDialog({ open, onOpenChange, title, description, onConfirm, confirmLabel = "Eliminar" }: {
  open: boolean; onOpenChange: (v: boolean) => void; title: string; description: React.ReactNode; onConfirm: () => void; confirmLabel?: string;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border border-red-500/30 text-cream max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full bg-red-500/15">
              <AlertTriangle className="size-4 text-red-400" />
            </div>
            <DialogTitle className="font-display text-xl text-cream">{title}</DialogTitle>
          </div>
          <DialogDescription className="text-cream/60 pt-1">{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" className="border-gold/30 text-cream" onClick={() => onOpenChange(false)}>Cancelar</Button>
          <Button variant="destructive" onClick={() => { onConfirm(); onOpenChange(false); }}>{confirmLabel}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
```

### 2.10 Admin Shell (sidebar + mobile drawer)
**`src/components/admin/admin-shell.tsx`** — the layout chrome for all dashboard pages. Desktop sidebar + mobile Sheet drawer + "Ver sitio" link + logout button. Active nav item gets gold highlight + animated dot.

Key structure:
- `NAV_ITEMS` array: `{ href, label, icon }` for each section (Dashboard, Reservations, Cuts, Gallery, Testimonials, Pricing, Videos, Settings).
- Active state: `pathname === "/admin"` for dashboard, else `pathname.startsWith(item.href)`.
- Desktop: fixed 256px sidebar (`hidden lg:flex`).
- Mobile: sticky top bar with hamburger that opens a `Sheet` (shadcn/ui) from the left containing the same nav.
- Logout calls `DELETE /api/admin/auth` then redirects to `/admin/login`.
- Each nav link: gold bg + border when active, transparent with hover-gold otherwise. Active item shows a small animated gold dot (`motion.span` with `layoutId`).

### 2.11 Login Page
**`src/app/admin/login/page.tsx`** — centered card with password field (show/hide toggle), "Ingresar" button, ambient glow. On submit: POST to `/api/admin/auth`, toast on success/failure, redirect to `/admin` on success. Full code in the source project; key form handler:
```tsx
async function handleSubmit(e: React.FormEvent) {
  e.preventDefault();
  setLoading(true);
  try {
    const res = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      toast({ title: "Acceso denegado", description: data.error ?? "Contraseña incorrecta", variant: "destructive" });
      setLoading(false); return;
    }
    toast({ title: "Bienvenido" });
    router.push("/admin"); router.refresh();
  } catch { toast({ title: "Error", variant: "destructive" }); setLoading(false); }
}
```

### 2.12 Dashboard Page
**`src/app/admin/(dashboard)/page.tsx`** — fetches stats from multiple API routes in parallel (`Promise.all`), shows 7 stat cards (total/pending/confirmed/today reservations, cuts/gallery/testimonials counts), a "recent reservations" table (last 5), and quick-link buttons. Uses Framer Motion `fadeUp` variants for staggered card entrance. "Sistema en línea" pulse indicator.

### 2.13 CRUD Page Pattern (use Cuts as template)
**`src/app/admin/(dashboard)/cuts/page.tsx`** — the canonical CRUD page. Structure:
1. `useAdminResource<Cut>("cuts")` → `{ items, loading, create, update, remove }`.
2. `PageHeader` with "Nuevo corte" button.
3. Loading state: skeleton grid (`animate-pulse`).
4. Empty state: `EmptyState` card.
5. Item grid: cards with image, order badge, visible/hidden badge, name, origin, description, edit + delete icon buttons (with `aria-label`).
6. Form `Dialog`: fields for name, origin, **ImageUpload** (img), description (Textarea), order (number), visible (Switch). Cancel + submit buttons. Submit calls `create` or `update` based on `editing` state, shows toast, closes dialog.
7. `ConfirmDeleteDialog` for safe deletion.

> **Replicate this page** for gallery, testimonials, pricing, videos. Adjust fields per model. For pricing, the `features` field is a textarea where each line becomes an array item: `features: form.features.split("\n").filter(Boolean)` on save, `features: JSON.parse(tier.features).join("\n")` when editing.

### 2.14 Reservations Page (special case)
**`src/app/admin/(dashboard)/reservations/page.tsx`** — not a generic CRUD resource. Features:
- Table view (not cards) with columns: Cliente, Contacto, Fecha, Hora, Comensales, Ocasión, Estado, Acciones.
- **Filters**: search input (name/email/phone) + status dropdown (all/pending/confirmed/cancelled).
- **Actions per row**: view details (eye), confirm (check), cancel (x), delete (trash) — each an icon button with `aria-label`.
- **Detail dialog**: shows all reservation fields including notes, with confirm/cancel buttons.
- **Delete confirmation dialog**.
- **CSV export**: builds a CSV string from filtered rows, creates a Blob, triggers download via `<a>`. Includes BOM (`\ufeff`) for Excel UTF-8 compatibility.
- Status update via `PATCH /api/admin/reservations/[id]` with `{ status }`.

CSV export function:
```ts
function exportCSV() {
  const rows = [
    ["Nombre","Email","Teléfono","Fecha","Hora","Comensales","Ocasión","Estado","Notas"],
    ...filtered.map((r) => [r.name, r.email, r.phone, r.date, r.time, String(r.guests), r.occasion ?? "", STATUS_LABELS[r.status] ?? r.status, (r.notes ?? "").replace(/\n/g, " ")]),
  ];
  const csv = rows.map((row) => row.map((c) => `"${(c ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `reservas-${new Date().toISOString().slice(0,10)}.csv`; a.click();
  URL.revokeObjectURL(url);
}
```

### 2.15 Settings Page
**`src/app/admin/(dashboard)/settings/page.tsx`** — grouped form (General, Contact, Hours, Hero, Ratings) that loads all settings via GET and saves via PUT. Password field is `type="password"` and left blank = keep current. Save button calls `PUT /api/admin/settings` with the whole object.

### 2.16 Security Checklist (MUST verify)
- [ ] Every admin API route (except `auth`) calls `isAdminLoggedIn(req)` and returns 401 if false.
- [ ] Cookie value is `SHA-256(password)`, not the plaintext password or a constant.
- [ ] Cookie is `httpOnly`, `sameSite: "lax"`, `secure` in production, 7-day maxAge.
- [ ] `settings` GET never returns `admin_password` (redacted set).
- [ ] `settings` PUT enforces an allowlist of keys (rejects arbitrary key injection).
- [ ] All Prisma calls wrapped in try/catch with `handleRouteError` (P2025 → 404).
- [ ] Input validation: required fields, `typeof` checks, `.slice()` length limits, `Number.isFinite`.
- [ ] All icon-only buttons have `aria-label`.
- [ ] `admin_password` field in settings UI is `type="password"`.

---

## Feature 3 — "Follow Us" Instagram Marquee Carousel

A dual-row, auto-scrolling carousel of image cards (Instagram-style) that pauses on hover. Each card has an image, an Instagram icon badge, and a hover overlay showing likes + caption. Links to the Instagram profile. Includes a stats bar below.

### 3.1 CSS (in `globals.css`)
The marquee animation. The track is duplicated (array × 2) so it loops seamlessly. `translateX(-50%)` moves exactly one copy width.

```css
/* Marquee — auto-scrolling carousel */
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee { animation: marquee 40s linear infinite; }
.animate-marquee-slow { animation: marquee 60s linear infinite; }
.animate-marquee-reverse { animation: marquee 50s linear infinite reverse; }

/* Pause on hover */
.marquee-track:hover .animate-marquee,
.marquee-track:hover .animate-marquee-slow,
.marquee-track:hover .animate-marquee-reverse {
  animation-play-state: paused;
}
```

### 3.2 The Component (`src/components/site/instagram-feed.tsx`)

```tsx
"use client";

import { motion } from "framer-motion";
import { Instagram, Heart } from "lucide-react";

type IgPost = { src: string; caption: string; likes: string };

// In production, fetch these from your DB or Instagram API.
// Here they're hardcoded for the demo — replace with your own images.
const POSTS: IgPost[] = [
  { src: "/images/post-1.jpg", caption: "Picanha al punto perfecto 🔥", likes: "1.2k" },
  { src: "/images/post-2.jpg", caption: "El arte del corte gaúcho", likes: "894" },
  // ... 10-12 posts total
];

const INSTAGRAM_URL = "https://www.instagram.com/yourhandle/";

export function InstagramFeed() {
  // Duplicate the array so the marquee loops seamlessly
  const loop = [...POSTS, ...POSTS];

  return (
    <section id="instagram" className="relative py-24 md:py-32 overflow-hidden bg-card/20">
      {/* Header: handle + heading + "Ver más" button */}
      <div className="container mx-auto max-w-7xl px-5 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-5"
            >
              <Instagram className="h-5 w-5 text-gold" strokeWidth={1.5} />
              <span className="text-gold text-[11px] tracking-[0.4em] uppercase">@yourhandle</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl text-cream leading-[1.05]"
            >
              Síguenos en <span className="text-gold-gradient italic">el fuego</span>
            </motion.h2>
          </div>
          <motion.a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="inline-flex items-center gap-2 text-cream/80 hover:text-gold transition-colors text-sm border border-gold/30 px-5 py-3 rounded-sm hover:border-gold/60 hover:bg-gold/5"
          >
            <Instagram className="h-4 w-4" />
            Ver más en Instagram
          </motion.a>
        </div>
      </div>

      {/* Row 1 — scrolls left-to-right */}
      <div className="marquee-track relative flex overflow-hidden">
        <div className="flex gap-4 md:gap-6 animate-marquee shrink-0 pr-4 md:pr-6">
          {loop.map((post, i) => (<IgCard key={`r1-${i}`} post={post} />))}
        </div>
      </div>

      {/* Row 2 — scrolls right-to-left (reverse), offset start */}
      <div className="marquee-track relative flex overflow-hidden mt-4 md:mt-6">
        <div className="flex gap-4 md:gap-6 animate-marquee-reverse shrink-0 pr-4 md:pr-6">
          {[...POSTS.slice(6), ...POSTS.slice(0, 6), ...POSTS.slice(6), ...POSTS.slice(0, 6)].map((post, i) => (
            <IgCard key={`r2-${i}`} post={post} />
          ))}
        </div>
      </div>

      {/* Fade edges (left + right gradients so cards fade in/out) */}
      <div className="absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-charcoal to-transparent pointer-events-none z-10" />
      <div className="absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-charcoal to-transparent pointer-events-none z-10" />

      {/* Bottom stats bar */}
      <div className="container mx-auto max-w-7xl px-5 mt-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-8 md:gap-14"
        >
          {[
            { num: "+15k", label: "Seguidores" },
            { num: "+800", label: "Publicaciones" },
            { num: "4.8★", label: "Valoración" },
            { num: "+10k", label: "Comensales felices" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl md:text-4xl text-gold-gradient">{s.num}</p>
              <p className="text-[10px] tracking-[0.25em] uppercase text-cream/45 mt-1">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function IgCard({ post }: { post: IgPost }) {
  return (
    <a
      href={INSTAGRAM_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative shrink-0 w-56 md:w-72 overflow-hidden rounded-sm border border-gold/15 hover:border-gold/45 transition-all duration-500"
    >
      <div className="relative h-56 md:h-72 overflow-hidden">
        <img
          src={post.src}
          alt={post.caption}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay — always present, intensifies on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
        {/* Instagram icon badge — top right */}
        <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-charcoal/60 backdrop-blur-sm border border-gold/30 flex items-center justify-center">
          <Instagram className="h-4 w-4 text-gold" strokeWidth={1.5} />
        </span>
        {/* Hover overlay: likes + caption — slides up on hover */}
        <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <div className="flex items-center gap-1.5 text-cream text-xs">
            <Heart className="h-3.5 w-3.5 text-ember" fill="currentColor" />
            <span>{post.likes}</span>
          </div>
          <p className="text-cream/85 text-xs mt-1 line-clamp-2">{post.caption}</p>
        </div>
      </div>
    </a>
  );
}
```

### 3.3 Key behaviors
- **Seamless loop**: the `POSTS` array is duplicated (`[...POSTS, ...POSTS]`) and the animation translates `-50%` (exactly one copy's width), so when it resets there's no visible jump.
- **Two rows, opposite directions**: row 1 uses `animate-marquee` (left-to-right), row 2 uses `animate-marquee-reverse`. Row 2 starts with a different slice (`POSTS.slice(6)`) so the two rows aren't visually synced.
- **Pause on hover**: the `.marquee-track:hover` CSS pauses all child animations. Hovering any card pauses the whole row.
- **Fade edges**: left and right gradient overlays (from `bg-charcoal` to transparent) so cards fade in/out at the edges instead of being hard-clipped.
- **Card hover effect**: image scales to 1.1 (`group-hover:scale-110`, 700ms), overlay intensifies, likes + caption slide up.
- **Cards are fixed width** (`w-56 md:w-72`) and `shrink-0` so they don't compress.
- **Stats bar**: 4 metrics in gold-gradient text below the carousel.

### 3.4 Making it DB-driven (optional)
To let admins edit the posts, create a `GalleryItem`-style model and fetch it server-side, then pass to the component as props. The marquee logic stays the same.

### 3.5 Sourcing images
Since Instagram requires authentication to scrape, the cleanest approaches are:
1. **Admin upload**: use the ImageUpload component (Feature 2.7) to let the site owner upload their Instagram screenshots/photos directly.
2. **URL paste**: the Instagram mobile app → tap a post → "Copy Link" → the URL won't directly give an image, but on desktop instagram.com you can right-click an image → "Copy image address" and paste it.
3. **Static array**: hardcode image URLs (as in the demo) — fastest for a first launch.

---

## Final Notes for the Coding Agent

1. **Install dependencies**: `bun add framer-motion` (lucide-react and shadcn/ui should already be present).
2. **Run `bun run db:push`** after adding the Prisma models.
3. **Seed the DB**: create a seed script that inserts initial `VideoShowcase`, `GalleryItem`, `SiteSetting` rows (including `admin_password` = your chosen password).
4. **ISR**: public pages that read from the DB should use `export const revalidate = 60` so admin edits appear within 60 seconds.
5. **Test auth**: verify that hitting any `/api/admin/*` route without a cookie returns 401, and that `admin_password` never appears in any API response.
6. **Accessibility**: all icon-only buttons need `aria-label`. Use semantic HTML (`<section>`, `<nav>`, `<main>`).
7. **Responsive**: test at 390px (mobile), 768px (tablet), 1280px (desktop). The admin sidebar collapses to a mobile drawer at `lg` breakpoint.
