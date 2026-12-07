# Darenz Jasper Hicap — Portfolio

Personal engineering portfolio for **Darenz Jasper A. Hicap**, built as a single-page Next.js 16 application for fast, scannable technical review.

**Live Site:** https://darenzhicap.netlify.app

---

## Repository Summary

| Path | Purpose |
| :--- | :--- |
| `app/` | Next.js App Router pages, Server Action (`actions/contact.ts`), metadata, `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image.tsx`, and global Tailwind v4 tokens (`globals.css`) |
| `app/(root)/[slug]/` | Static redirect routes (`/projects`, `/skills-and-certificates`, `/experiences`, `/contact`) mapping legacy section paths to anchor links |
| `components/` | Section modules (`Home`, `Projects`, `Experiences`, `Skills-certificates`, `Contact`, `Navbar`, `footer`) and shared UI primitives (`accordion`, `image-lightbox`, `see-more`, `icons`, `switch`, `splash-screen`) |
| `utils/` | Portfolio content (`constants/index.ts`), TypeScript definitions (`types.ts`), Zustand theme store (`store/theme-store.ts`), and Zod contact schema (`validation/contact.ts`) |
| `public/` | WebP project screenshots, certificate scans, skill icons, company logos, PWA icons, and service worker (`sw.js`) |
| `.github/workflows/` | GitHub Actions workflow (`deploy.yml`) running Bun lint, typecheck, and Netlify deploys |
| `netlify.toml` & `next.config.ts` | Security headers, Content Security Policy (CSP), `darenzhicap.dev` 301 redirects, and image cache config |

---

## Page Sections

1. **Hero (`#about`)**: Headline, background summary, CTAs (`View Selected Work`, `Resume / CV`), core stack strip, portrait, Cavite (`UTC+8`) location badge, and GitHub/LinkedIn links.
2. **Selected Work & Other Work (`#projects`)**:
   - **Selected Work**: Full-width `TicketSupport` split card with a 5-slide keyboard-accessible screenshot carousel and lightbox, followed by a 3-column row (`Redbiomed`, `E-CPLGT`, `TOPCIT LCMS`).
   - **Other work & prototypes**: 3-column card grid covering `Event Management System API`, `IoT RFID Warehouse Tracking (Prototype)`, and `Media Utilities`.
3. **Experience (`#experiences`)**: Chronological work history across GP Synergia Technologies Corp. / Kubernlabs Inc. (Full-Stack Developer, IT Help Desk Specialist) and the City Government of General Trias (IT Support Intern).
4. **About & Stack (`#skills`)**: Engineering background, `Currently` status block (`Building`, `Learning`, `Exploring`), and **Technical Stack** pills grouped by `Frontend`, `Backend & Data`, and `Cloud & Platform`.
5. **Verification / Credentials (`#credentials`)**: Highlights 3 featured credentials (`AWS Cloud Practitioner`, `TESDA Programming (Java) NC III`, `DICT Intermediate Level of Cloud Computing`) with an expandable toggle below the grid revealing all 9 verified records.
6. **Contact (`#contact`)**: Direct email with copy-to-clipboard and mail-client actions, GitHub/LinkedIn/Resume links, and a Turnstile-protected contact form backed by a Server Action.
7. **Navigation (`Navbar`)**: Fixed top bar at page load that swaps to a compact bottom-right floating icon rail on scroll, paired with a mobile navigation drawer and persistent light/dark theme toggle.

---

## Featured Work

### TicketSupport
- **Status:** Production (Personal Monorepo · Open Source)
- **Live Demo:** https://ticketsupport-helpdesk.vercel.app
- **Source:** https://github.com/Hakdoooooooooooog/ticket-support-v1
- **Overview:** Separates a customer portal (`/portal`) and staff triage desk (`/admin`) in one TypeScript monorepo (`Next.js 16`, `NestJS 12`, `PostgreSQL`, `Redis`), with live queue presence, coalesced email and Discord digests, and `Asia/Manila` SLA tracking. Includes a **Request Walkthrough** action that scrolls to `#contact` and pre-fills the form.

### Redbiomed
- **Status:** Offline (GP Synergia Build · Frontpage Preview)
- **Overview:** Commercial B2B storefront and ordering platform built at GP Synergia for institutional peptide buyers across Southeast Asia. Pairs a Next.js storefront with modular NestJS services, Redis catalog caching (<120ms reads), GitLab CE multi-stage Docker CI/CD, and Terraform-managed AWS infrastructure.

### E-CPLGT & TOPCIT LCMS
- **E-CPLGT:** Live public library catalog for the City Public Library of General Trias ([demo](https://e-cplgt.netlify.app/), [source](https://github.com/Hakdoooooooooooog/e-library)).
- **TOPCIT LCMS:** Decoupled React and Node.js/Express exam-prep platform for Cavite State University ([web](https://github.com/Hakdoooooooooooog/lcms-topcit-app), [API](https://github.com/Hakdoooooooooooog/topcit-lcms-app-server)).

---

## Technical Stack & Security

- **Framework & Runtime:** Next.js 16 (App Router, Turbopack), React 19, TypeScript 5, Bun
- **Styling & Motion:** Tailwind CSS v4 (semantic light/dark tokens in `app/globals.css`), Base UI Navigation Menu, `motion/react` with `prefers-reduced-motion` support
- **Icons:** `lucide-react` paired with inline 24×24 brand/tech SVGs (`LinkedInIcon`, `GitHubIcon`, `ExpressIcon`) in `components/icons.tsx`
- **Forms & Mail:** React Hook Form, Zod v4, lazy-mounted Cloudflare Turnstile (`@marsidev/react-turnstile`), and Nodemailer SMTP in `app/actions/contact.ts`
- **State & PWA:** Zustand 5 (persisted theme), dynamic `opengraph-image.tsx`, `manifest.ts`, JSON-LD `Person` / `ProfilePage` schema, and `public/sw.js`
- **Headers & CSP:** Strict `Content-Security-Policy`, `X-Frame-Options: DENY`, `Strict-Transport-Security`, and `Permissions-Policy` configured in both `next.config.ts` and `netlify.toml`

---

## Environment Variables

Copy the example file to configure local development:

```bash
cp .env.example .env.local
```

| Variable | Description | Default / Example Value |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile public site key | `1x00000000000000000000AA` (always passes in dev) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key | `1x0000000000000000000000000000000AA` (always passes in dev) |
| `SMTP_HOST` | SMTP server host | `smtp.gmail.com` |
| `SMTP_PORT` | SMTP port | `465` (SSL) or `587` (TLS) |
| `SMTP_SECURE` | Use TLS/SSL | `true` for 465, `false` for 587 |
| `SMTP_USER` | SMTP username / sender account | Empty in `.env.example` |
| `SMTP_PASS` | SMTP password or app password | Empty in `.env.example` |
| `SMTP_FROM` | Sender display name and address | `"Portfolio Contact <no-reply@example.com>"` |
| `CONTACT_RECEIVER_EMAIL` | Target inbox for contact submissions | `hicap.darenzjasper@gmail.com` |

---

## Deployment & CI/CD

Deploys to Netlify via GitHub Actions (`.github/workflows/deploy.yml`):

- **Pull Requests to `master`:** Runs `bun install --frozen-lockfile`, `bun run lint`, and `bun run typecheck`, then publishes a Netlify deploy preview.
- **Push to `master`:** Runs the same checks and deploys to production.
- **Secrets:** Configure `NETLIFY_AUTH_TOKEN`, `NETLIFY_SITE_ID`, and `NEXT_PUBLIC_TURNSTILE_SITE_KEY` in GitHub Actions secrets, plus live Turnstile and `SMTP_*` variables in Netlify environment settings.

---

## Local Development

```bash
bun install
bun run dev
bun run lint
bun run typecheck
bun run build
```

---

## License

Licensed under the [MIT License with Personal Assets & Identity Reservation](LICENSE). Code and components are open source; biographical content, credentials, personal likeness, and project screenshots are reserved.
