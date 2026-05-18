# Verdant: Luxury Sustainable Clothing Landing Page

> Wear less. Wear better.

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Next.js](https://img.shields.io/badge/next.js-14-black)
![Framer Motion](https://img.shields.io/badge/framer--motion-latest-purple)
![Tailwind](https://img.shields.io/badge/tailwind-3-38BDF8)
![TypeScript](https://img.shields.io/badge/typescript-5-3178C6)

**Live site: [clothing-brand-verdant-may17-2026.vercel.app](https://clothing-brand-verdant-may17-2026.vercel.app)**

---

## What It Is

Verdant is a concept landing page for a luxury sustainable clothing brand. UI exercise number two, this time light and minimal rather than the dark moody palette from Savour. The brief: natural materials, ethical production, built to last a lifetime. Built with Next.js 14, Framer Motion, and Tailwind CSS. Deployed on Vercel.

---

## Design System

**Typography**
Cormorant Garamond for display headings with italic weight contrast. Inter for body text. The gap between the two carries the fashion feel without overdesigning.

**Color**
Warm white background, not pure white. Muted sage green as the primary accent. Warm sand and linen as secondary tones. Deep charcoal for text instead of black.

**Motion**
Spring physics throughout, no linear easing. Scroll reveals use whileInView with once: true. Enter recipe: opacity 0 to 1, y 8 to 0, blur 4px to 0. staggerChildren 0.08 on grid containers. AnimatePresence on mobile menu and card hover reveals.

---

## Sections

- Navbar: fixed, Cormorant logo, 4 links, ghost Shop Now button. useScroll adds backdrop blur at 50px
- Hero: full viewport, italic serif headline "Clothing that outlasts trends. Materials that outlast generations." Linen photo right with parallax
- Philosophy: 3 commitments — Natural Materials, Ethical Production, Lifetime Guarantee. Custom SVG icons, hairline dividers
- Featured Collection: asymmetric grid with 4 products — Atelier Linen Shirt, Cloud Knit Pullover, Wabi Trousers, Nomad Coat. Hover reveals back photo and Add to Bag overlay
- Impact Numbers: editorial layout, pull quote "Every purchase plants 3 trees", 84k trees planted and 0% synthetic dyes stacked right
- Process: 4 steps with photos — Linen, Design, Craft, Yours
- Testimonials: 3 cards at offset heights, Cormorant italic blockquotes from real-sounding customers
- Sustainability Report: full-bleed forest photo, charcoal overlay, "In 2024 we planted 84,000 trees, used zero synthetic dyes, and paid every worker 3x the local living wage"
- CTA: "Wear less. Wear better." centered, two buttons, free shipping callout
- Footer: 4-column with Shop, Company, Support links and B Corp certification badge

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14, TypeScript |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Fonts | Cormorant Garamond, Inter |
| Deployment | Vercel |

---

## Deployment

Deployed on Vercel, auto-deploys on every push to main. To deploy your own version, fork the repo, connect to Vercel, set the framework preset to Next.js, and push.

---

## What I Learned

Light and minimal is harder than dark and moody. A dark palette lets atmosphere do a lot of the work. Warm whites force every spacing decision and type scale choice to carry its own weight. The asymmetric product grid took the most iteration — getting one card to span two rows while keeping the rest proportional. The parallax on the hero and sustainability sections needed careful useScroll and useTransform tuning to feel smooth rather than jarring.

---

## About

Built by Youbo (Damon) Bao, a student developer at Ridley College interested in mechanical engineering, aerospace, and building things at the intersection of physics and software.
