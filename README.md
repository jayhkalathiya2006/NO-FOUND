# NO FOUND® — Immersive AI & Creative Technology Studio

An interactive, dual-theme (Dark & Light) Next.js + TypeScript + Three.js + GLSL + GSAP studio website for **NO FOUND®**.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling & Design System**: Tailwind CSS v4 + CSS Theme Variables (`data-theme="dark" | "light"`)
- **3D & Shaders**: Three.js, React Three Fiber, Drei, custom GLSL vertex/fragment shaders
- **Motion & Scroll**: GSAP + ScrollTrigger, Framer Motion, Lenis smooth scrolling
- **Validation & API**: Zod + Next.js Route Handler (`/api/contact`)
- **Audio**: Procedural Web Audio API synthesizer (muted by default; user opt-in)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Copy `.env.example` to `.env.local` and configure as needed:

| Variable | Purpose | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO, sitemap, and Open Graph | `https://nofound.ai` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Public general inquiry email | `hello@nofound.ai` |
| `NEXT_PUBLIC_PROJECTS_EMAIL` | Public new business / projects email | `projects@nofound.ai` |
| `NEXT_PUBLIC_SOCIAL_GITHUB` | GitHub profile URL | `https://github.com` |
| `NEXT_PUBLIC_SOCIAL_X` | X / Twitter profile URL | `https://x.com` |
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | LinkedIn company URL | `https://www.linkedin.com` |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Instagram profile URL | `https://www.instagram.com` |
| `CONTACT_WEBHOOK_URL` | Optional server-side JSON webhook endpoint for contact form relays | _(unset)_ |
| `RESEND_API_KEY` | Optional Resend API key for transactional email delivery | _(unset)_ |
| `CONTACT_RECIPIENT_EMAIL` | Recipient email for Resend delivery | `NEXT_PUBLIC_CONTACT_EMAIL` |

## Verification Commands

```bash
npm run typecheck
npm run lint
npm run build
```
