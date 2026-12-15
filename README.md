# Moslhey — Premium Full Stack Portfolio

**Mahmoud Mohammed Moslhey** · Full Stack Developer | AI & Cloud/DevOps Enthusiast

Premium bilingual (EN/AR) single-page portfolio with a 3D hero, interactive skills constellation, data-driven project case studies, contact form (email + WhatsApp), dark/light themes, RTL support, and a Vercel-ready serverless email backend.

## Brand palette

- Orange: `#F07824` and warm orange `#FF9A45`
- Charcoal: `#111315` and graphite `#24282B`
- Off-white: `#F5F5F5`
- Purple is intentionally excluded from the visual identity.

## Stack

React 18 · TypeScript · Vite · Three.js (React Three Fiber + drei) · Framer Motion · React Hook Form + Zod · Resend · CSS design-token system

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` and configure the required values.

> `/api/contact` is available on Vercel or through `vercel dev`. With plain `vite dev`, the form uses its explicit error state and direct Email / WhatsApp fallbacks.

## Deploy (Vercel)

1. Import this repository into Vercel.
2. Configure the environment variables listed in `.env.example`.
3. Deploy, then set the canonical URL and Open Graph image in `index.html` to the production domain.

## Project structure

- `api/contact.ts` — validated serverless contact endpoint with honeypot and rate limiting.
- `src/i18n.tsx` — English/Arabic dictionary and RTL provider.
- `src/data/projects.ts` — source of truth for projects, skills, journey, and links.
- `src/styles/index.css` — design tokens, themes, responsive styles, and reduced-motion support.
- `src/components/` — hero, 3D scene, skills, projects, case studies, architecture diagram, and contact UI.
- `public/` — CV and visual assets.

## Content and integrity

- Project facts are maintained in `src/data/projects.ts`.
- Demo figures in visuals must remain clearly labeled as demo data.
- No fabricated testimonials, metrics, clients, or work experience.
- NOVA is presented as a supervision layer over PLC/SCADA, not as a replacement.
- Health-related projects must retain clear medical-safety disclaimers.

---

**Brand:** Moslhey  
**Owner:** Mahmoud Mohammed Moslhey  
**GitHub:** [@Moslhi](https://github.com/Moslhi)
