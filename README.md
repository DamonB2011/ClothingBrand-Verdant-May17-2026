# Verdant: Luxury Sustainable Clothing Landing Page

> Wear less. Wear better.

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Next.js](https://img.shields.io/badge/next.js-14-black)
![Framer Motion](https://img.shields.io/badge/framer--motion-latest-purple)
![Tailwind](https://img.shields.io/badge/tailwind-3-38BDF8)
![TypeScript](https://img.shields.io/badge/typescript-5-3178C6)

---

## What It Is

Verdant is a concept landing page for a luxury sustainable clothing brand. The project was a UI exercise focused on light and minimal design (To contrast my Savour project a week ago), editorial typography, and motion that feels considered rather than decorative. Built with Next.js 14, Framer Motion, and Tailwind CSS. Deployed on Vercel.

The brief: premium sustainable fashion. Natural materials, ethical production, built to last a lifetime. The opposite of fast fashion.

---

## Design System

**Typography**
Cormorant Garamond for all display headings. Italic weight contrast for an editorial, fashion-forward feel. Inter for body text to keep reading comfortable. The contrast between the two creates the luxury feel without trying too hard.

**Color**
Warm white background rather than pure white. Muted sage green as the primary accent. Warm sand and linen tones as secondary. No pure black anywhere — deep charcoal for text keeps it soft.

**Motion**
Spring physics throughout. No linear easing. All scroll reveals use whileInView with once: true. Standard enter recipe: opacity 0 to 1, y 8 to 0, blur 4px to 0. staggerChildren 0.08 on all grid containers. AnimatePresence on mobile menu and card hover reveals.

---

## Sections

- Navbar: fixed, Cormorant logo, 4 links, ghost Shop Now button. useScroll adds backdrop blur at 50px scroll
- Hero: full viewport, left-aligned italic serif headline, Unsplash linen photo right with parallax via useScroll and useTransform
- Philosophy: 3-pillar strip with custom SVG icons, hairline dividers, no card borders
- Featured Collection: asymmetric grid, large card spanning 2 rows, AnimatePresence hover reveals back photo and Add to Bag overlay
- Impact Numbers: editorial layout, large pull quote left, two stats stacked right. No standard metric grid
- Process: 4 steps with 3:4 ratio photos above step numbers. Linen, Design, Craft, Yours
- Testimonials: 3 cards at offset heights, Cormorant italic blockquotes
- Sustainability Report: full-bleed forest photo with parallax, charcoal overlay, white serif text
- CTA: centered, two buttons, no competing actions
- Footer: 4-column with brand blurb and links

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

Deployed on Vercel with automatic deploys on every push to main. To deploy your own version, fork the repo, connect to Vercel, set the framework preset to Next.js, and push.

---

## What I Learned

Light and minimal is harder than dark and moody. With a dark palette you can hide a lot behind atmosphere. With warm whites and soft greens everything has to be deliberate. Spacing, type scale, and image choice carry the whole design. The asymmetric product grid was the most interesting layout challenge — getting one card to span two rows while keeping the others proportional took several passes. The parallax on the hero and sustainability report sections also required careful useScroll and useTransform configuration to feel smooth rather than jarring.

---

## About

Built by Youbo (Damon) Bao, a student developer at Ridley College interested in mechanical engineering, aerospace, and building things at the intersection of physics and software.
