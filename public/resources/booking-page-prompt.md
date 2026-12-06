# Prompt: Build a Personal Booking + Projects Site (dark purple theme)

> Paste everything below into your AI coding tool (Claude Code, Cursor, v0, Lovable, etc.).
> Attach the three reference images if the tool supports images: (1) the booking page layout screenshot, (2) the projects page layout screenshot, (3) the purple color-reference image.
> Recommended order: ask the tool to build **Page 1 (`/30-min`)** first, then **Page 2 (`/projects`)** in a second message.

---

## Role

You are a senior front-end developer and UI designer. Build a small, minimal **two-page personal site** (a booking page and a projects page) using the layouts described below and the **dark purple color style** of the color reference (near-black background, soft purple glow, white text, electric-purple accents, glowing purple button). The page lets visitors connect, discuss an opportunity, or propose a collaboration by booking a free 30-minute call.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (subtle fade/slide-up on load only)
- **Icons:** lucide-react (+ simple inline SVGs for WhatsApp, Telegram, Google Meet if needed)
- **Booking widget:** Cal.com inline embed (`@calcom/embed-react`), link: `maruf-mithon/30min`
- **Fonts (`next/font`):** **Space Grotesk** (or a similar geometric grotesque) for headings/body, **Geist Mono / JetBrains Mono** for badges, pills and small labels
- **Deployment:** Netlify-ready (site URL: `https://mith9n.netlify.app`), include `netlify.toml` and `@netlify/plugin-nextjs` setup

## Routes

- `/30-min` — booking page (Page 1)
- `/projects` — projects showcase page (Page 2, specified after Page 1 below)
- `/admin` — placeholder only

---

## Visual Design

**Overall look:** dark, premium, minimal. Near-black page with a soft purple glow, white text, one big dark rounded card, floating dark glass pill UI elements, and electric-purple accents. No traditional top navbar and no footer.

### Design tokens (dark purple)
- Page background: `#050407` (near-black with a faint violet tint)
- Background glows (fixed, blurred radial gradients, layered behind everything):
  - bottom-right: `radial-gradient(circle at 85% 90%, rgba(120, 30, 200, 0.40), transparent 55%)`
  - mid-left, subtle: `radial-gradient(circle at 10% 60%, rgba(80, 20, 140, 0.20), transparent 50%)`
  - optional very faint noise/grain overlay (2–3% opacity) like the reference
- Surfaces (card): `#0B0711` with `1px` border `rgba(255,255,255,0.08)`
- Glass pills / dock: `rgba(255,255,255,0.06)` + `backdrop-blur-md` + border `rgba(255,255,255,0.10)`
- Primary text: `#FFFFFF`; muted text: `#A89FB8`
- Accent purple (highlighted words, dots, selected date): `#A624F5`
- Button gradient (primary): `linear-gradient(180deg, #B53BFF 0%, #8B16DB 100%)`, border `1px solid #C770FF`, text dark `#1A0A2A`, glow `0 0 32px rgba(166, 36, 245, 0.45)`, `rounded-xl`
- WhatsApp chip (brand-tinted for dark): bg `rgba(37, 211, 102, 0.15)`, text `#4ADE80`
- Telegram chip: bg `rgba(56, 170, 235, 0.15)`, text `#5BC0F8`
- Radius: pills `rounded-full`; main card `rounded-[40px]`; buttons `rounded-xl`
- Shadows: purple glow style, e.g. `0 10px 50px rgba(120, 30, 200, 0.25)`
- Text selection (`::selection`): `rgba(166, 36, 245, 0.40)` background, white text

### Layout (top → bottom, everything centered, max content width ~1100px)

**1. Floating "Resume" button (fixed, top-right, ~24px from edges)**
- **Secondary style** (like the white pill in the layout reference, but dark): dark glass pill, white text, `px-6 py-3.5`, subtle border, soft purple glow on hover
- File/document icon (lucide `FileText`) + bold text **"Resume"**
- The glowing purple primary button is reserved for main actions (e.g. "Wanna talk?", "Sit with me →")
- Opens `/resume/Maruf_Hasan_Mithon_Resume.pdf` in a new tab

**2. Floating vertical dock (fixed, left side, vertically centered, ~30px from left)**
- Dark glass vertical pill, ~95px wide, 5 icon buttons stacked with generous spacing
- Thin line icons (lucide), white at 80% opacity, ~28px:
  1. `Home` → `/`
  2. `Folder` → `/projects`
  3. `Briefcase` → `/#experience`
  4. `GraduationCap` → `/#education`
  5. `ShieldCheck` → `/admin` (link only; the admin panel itself is built separately, until then show a simple "Admin coming soon" placeholder page at `/admin`)
- Active/hover: icon turns white 100% with a soft purple glow behind it, small scale-up, plus a tooltip label to the right (Home, Projects, Experience, Education, Admin)
- On mobile (<768px): the dock becomes a horizontal floating glass pill fixed at the bottom center

**3. Badge pill (top of hero)**
- Dark glass pill, small, centered
- Purple dot (`#A624F5`, gentle pulse + glow) + monospace text: **"Open for Collaboration"**

**4. Heading**
- Very large, bold, tight letter-spacing (`tracking-tighter`), white, ~80–96px on desktop (scale down on mobile)
- Text: **"Let's Connect"** — the word **"Connect"** is highlighted in accent purple `#A624F5` (solid color, subtle text glow), exactly like "30-min" is highlighted in the color reference
- Immediately after the text, on the same line: a **circular profile photo** (~72px) with a thin purple gradient ring and soft purple glow, from `/profile_img.jpg`

**5. Description paragraph**
- Centered, ~22px, relaxed line-height, max-width ~820px, white (muted for secondary words is fine)
- Text: *"Have an opportunity to discuss or an idea to collaborate on? Let's talk for 30 minutes and see how we can work together."*

**6. Info pill**
- Dark glass pill, monospace text, centered
- **"No pressure. Just a conversation"** + small dot separator + **"Free 30-min Call"** in bold accent purple

**7. Contact line**
- Muted text: *"Select a date and time below, or message directly on"* then inline chips:
  - **WhatsApp** chip (green-tinted, WhatsApp icon) → `https://wa.me/8801799896713`
  - the word "or"
  - **Telegram** chip (blue-tinted, paper-plane icon) → `https://t.me/Mi3hon`
  - Chips are small rounded rectangles (`rounded-md`, `px-2.5 py-0.5`), open in a new tab

**8. Booking card (large dark card, `rounded-[40px]`, 1px subtle border, purple-tinted shadow, padding ~36px, width ~1100–1200px)**
- Top area: small muted text **"Connecting with Google Calendar & Google Meet"** and a skeleton with **"Loading booking calendar..."** until the embed is ready; fade out when loaded
- Inside: **Cal.com inline embed**, **dark theme**, `month_view`, brand color `#A624F5`. Left column (host avatar, name, event title, "30m", Google Meet, timezone), middle (month calendar; selected date solid purple with a dot, other dates dark-gray rounded squares), right (12h/24h toggle and vertical list of time-slot buttons with subtle borders)
- Embed config:
  ```ts
  cal("ui", {
    theme: "dark",
    layout: "month_view",
    hideEventTypeDetails: false,
    styles: { branding: { brandColor: "#A624F5" } },
  });
  ```
  with `calLink="maruf-mithon/30min"`
- Thin divider line (`white/10`) under the embed
- Card footer row (monospace, small, muted):
  - Left: purple dot + **"Real-time availability synced with Google Calendar"**
  - Right: **"Direct link ↗"** → `https://cal.com/maruf-mithon/30min` (new tab), turns accent purple on hover

**Bottom spacing:** ~80px empty space below the card.

### Responsiveness
- Desktop-first, must look clean on tablet and mobile (360px+)
- Mobile: heading ~44px with avatar scaling, dock at bottom, Resume button smaller top-right, card padding ~16px, no horizontal scroll, pills and chips wrap gracefully

### Motion
- Page load: staggered fade + 12px slide-up (badge → heading → paragraph → pill → contact line → card)
- Hover: dock icons and Resume button lift slightly and the purple glow intensifies; chips brighten slightly
- Background glow drifts very slowly (20s+ loop)
- Respect `prefers-reduced-motion`

---

# Page 2: `/projects` (same dark purple theme, same dock)

Reuse the same background, glows, fonts, `DockNav` (with **Projects** shown as the active item: brighter icon, purple glow, small purple dot on the right edge) and `ResumeButton`. To the right of the Resume button add a **primary glowing purple button "Wanna talk?"** → `/30-min` (in the layout reference, Resume is a light pill and "Wanna talk?" is the solid colored one).

## Section A: Selected work

- Left-aligned heading, very large, bold, tight tracking, white, 3 lines:
  **"Selected work [folder icon] with premium execution [sparkle icon] and product clarity."**
  The icons are small dark rounded squares (~44px) with a purple icon inside, sitting inline in the text. Highlight nothing else in purple except the icon tiles.
- **Filter chips** row under the heading (mono font, small, `rounded-full`, dark glass): `All (n)`, `SaaS & Web Apps (n)`, `E-Commerce (n)`, `Full Stack (n)`. Active chip = solid purple gradient with dark text; counts shown in a small badge. Counts are computed from data. Filtering is client-side with a smooth layout animation.
- **Project grid:** 3 columns on desktop, 2 on tablet, 1 on mobile, gap ~24px. Each card (dark card `#0B0711`, `rounded-3xl`, 1px `white/8` border, purple glow on hover, lift on hover):
  1. **Thumbnail** (16:9, top, rounded top corners, image `object-cover`; if missing, dark placeholder with the project name). Overlays: top-left status pill **"Running"** with a small purple/green dot (only if status = running); top-right pill **"Private Repo"** (lock icon) or **"Public Repo"**
  2. **Meta row** (mono, tiny): left `01 · 2026` (index + year), right categories in accent purple uppercase, e.g. `FULL STACK · E-COMMERCE`
  3. **Title** (bold, ~20px, white)
  4. **Description** (muted, 3-line clamp)
  5. **Footer row** (divider above, mono, tiny): left **"Details →"** (links to `/projects/[slug]`), right **"LIVE LINK ↗"** (new tab) or muted **"LIVE LINK PENDING"** when no URL
- **CTA banner** after the grid: full-width rounded bar with the purple gradient, circular avatar (`/profile_img.jpg`) at the left, text **"Have a project in mind? Let's sit together for a 30-min free consultation"**, and a white pill button **"Sit with me →"** → `/30-min`.

## Section B: Upcoming Projects (optional, keep if I have upcoming work)

- Small amber pill badge (mono): **"IN PIPELINE & ARCHITECTURE PHASE"**
- Heading: **"Upcoming Projects [clock icon] on the horizon."** (same icon-tile style) + muted subtext: *"A sneak peek into upcoming digital products, open-source initiatives, and client solutions currently being designed and engineered."*
- 2-column grid of cards: dark placeholder thumbnail with centered orange spaced text **"UPCOMING PROJECT"** and a pill **"UPCOMING"** (clock icon) top-right; below: mono row `RELEASE TARGET · 2027` left and `FULL STACK` right in purple; title; muted description.

## Section C: Case Studies (optional)

- Mono label **"CASE STUDIES"**, heading: **"Research-led product stories that go beyond code."**, muted paragraph, and a pill button **"View all case studies →"** aligned right
- Case study card (same card style): image on top with a **"CASE STUDY"** pill, small year, title, one-line description, tag chips (mono, small), footer **"Read case study →"** and **"LIVE ↗"**

## Works with few projects (important)

I only have a small number of projects (about 1–4), so the page must look complete and intentional with few items:
- Everything is **data-driven**: never hardcode counts like 11 or 9
- **Filter chips** are generated only from categories that actually exist in the data, with correct counts. If there is only one category, hide the filter row entirely
- The grid is left-aligned and cards keep a fixed width, so 1, 2 or 3 cards never stretch awkwardly; the CTA banner stays below
- **Section B (Upcoming)** and **Section C (Case Studies)** render **only if their arrays are not empty**; otherwise they are completely hidden (no empty headings)
- Card index numbers (`01`, `02`...) are generated from array position
- Add a graceful empty state ("Projects coming soon") if `projects` is empty

## Data model (so adding a new project is easy)

All projects live in one typed file, `lib/projects.ts`, so adding a project = adding one object. Structure it so it can later be replaced by a database/admin panel without touching the UI.

```ts
export type Project = {
  slug: string;
  title: string;
  description: string;
  year: number;
  categories: ("Full Stack" | "SaaS & Web Apps" | "E-Commerce" | "AI / Web3")[];
  thumbnail?: string;            // /projects/<slug>.jpg
  repo: "public" | "private";
  status?: "running" | "building";
  liveUrl?: string;              // empty = "LIVE LINK PENDING"
  githubUrl?: string;
  techStack?: string[];
};
export const projects: Project[] = [ /* my projects */ ];
export const upcomingProjects = [ /* { title, description, releaseTarget, categories } */ ];
export const caseStudies = [ /* { slug, title, description, year, tags, image, liveUrl } */ ];
```

Seed `projects` with **2 clearly-labelled placeholder projects** (and leave `upcomingProjects` and `caseStudies` as empty arrays) that I will replace with my real ones (title, description, links, thumbnails). Do not invent real-sounding client names.

## `/projects/[slug]` detail page (simple)

Dark page with the thumbnail, title, description, tech stack chips, and buttons **"Live link ↗"** and **"GitHub ↗"** (only if provided), plus the same **"Sit with me →"** CTA. Static generation via `generateStaticParams`.

## `/projects` SEO

- **Title:** `Projects — Maruf Hasan Mithon`
- **Description:** `Selected full-stack, SaaS and e-commerce projects by Maruf Hasan Mithon.`
- Same OG/Twitter pattern as Page 1

---

## SEO & Metadata for `/30-min` (Next.js `metadata` API)

- **Title:** `Connect with Maruf Hasan Mithon — Book a Free 30-Min Call`
- **Description:** `Open for collaboration, opportunities, and new connections. Book a free 30-minute call with Maruf Hasan Mithon to discuss your idea, project, or proposal. No pressure. Just a conversation.`
- **Keywords:** `full stack developer, nextjs, react, postgresql, mongodb, saas, ecommerce, Bangladesh, web developer, Maruf Hasan Mithon`
- **Robots:** `index, follow`
- **Open Graph:** title, description, type `website`, url `https://mith9n.netlify.app/30-min`, image `/30-min.png` (1200×627, dark purple style), alt `Connect with Maruf Hasan Mithon — 30-min call`
- **Twitter:** `summary_large_image` with the same title, description, image
- JSON-LD (`Person`) with the social links below
- Generate `sitemap.xml` and `robots.txt`

## Folder Structure

```
app/
  layout.tsx
  page.tsx                  # simple home placeholder
  30-min/page.tsx           # main booking page
  projects/page.tsx         # projects showcase
  projects/[slug]/page.tsx  # project details
  admin/page.tsx            # "coming soon" placeholder
components/
  DockNav.tsx               # floating left dock (bottom bar on mobile)
  ResumeButton.tsx          # floating top-right button
  Hero.tsx                  # badge, heading + avatar, paragraph, pill, chips
  BookingCard.tsx           # client component: Cal.com embed + loader + footer row
  ProjectCard.tsx           # project card
  ProjectFilter.tsx         # filter chips (client)
  ConsultBanner.tsx         # "Sit with me" CTA bar
  UpcomingCard.tsx          # upcoming project card
  CaseStudyCard.tsx         # case study card
  BackgroundGlow.tsx        # purple glows + grain
lib/
  constants.ts              # name, links, colors, copy in one place
  projects.ts               # projects, upcoming projects, case studies data
public/
  profile_img.jpg                # profile photo (square, min 300x300)
  projects/                 # project thumbnails, <slug>.jpg (16:9, ~1280x720)
  30-min.png                # OG image (1200x627)
  resume/
    Maruf_Hasan_Mithon_Resume.pdf
netlify.toml
```

## Requirements Checklist

- [ ] All personal data, copy and color tokens stored in `lib/constants.ts` / Tailwind config
- [ ] `BookingCard` is a client component with a loading state
- [ ] Dark purple theme only; no theme toggle
- [ ] Colors, glow and button style closely match the color reference image
- [ ] Lighthouse score 95+ (Performance, SEO, Accessibility); text contrast AA on dark surfaces
- [ ] Semantic HTML, focus-visible states, `aria-label`s on icon-only dock buttons, alt text on avatar
- [ ] Clean typed code, no unused dependencies
- [ ] `README.md` with setup steps, Cal.com setup notes, and Netlify deploy steps

## Output Expected

1. Complete working code for every file above
2. Install commands (`npm install ...`)
3. Short setup instructions
4. Brief notes on how to tweak colors, text, and links

---

## My Information

| Field | Value |
|---|---|
| Full name | Maruf Hasan Mithon |
| Site | https://mith9n.netlify.app |
| Cal.com | https://cal.com/maruf-mithon/30min |
| WhatsApp | https://wa.me/8801799896713 (number: 01799896713) |
| Telegram | https://t.me/Mi3hon |
| GitHub | https://github.com/Mith9n |
| LinkedIn | https://www.linkedin.com/in/maruf-hasan-mithon |
| Theme | dark purple: bg `#050407`, accent `#A624F5`, button `#B53BFF → #8B16DB` |
| Resume file | public/resume/Maruf_Hasan_Mithon_Resume.pdf (served at /resume/Maruf_Hasan_Mithon_Resume.pdf) |
| Avatar | public/profile_img.jpg |
