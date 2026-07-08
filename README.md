# Verdant: Luxury Sustainable Clothing Landing Page

> Wear less. Wear better.

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Next.js](https://img.shields.io/badge/next.js-14-black)
![Framer Motion](https://img.shields.io/badge/framer--motion-latest-purple)
![Tailwind](https://img.shields.io/badge/tailwind-3-38BDF8)
![TypeScript](https://img.shields.io/badge/typescript-5-3178C6)

**Live site: [clothing-brand-verdant-may17-2026.vercel.app](https://clothing-brand-verdant-may17-2026.vercel.app)**

---## What It Is

Verdant: A Luxury Sustainable Clothing Brand - Concept Landing Page. My secondUI project was to explore the use of light colours in this simple website. I went for this light minimal look over the previous dark one for 'Savour', to focus on exploring the natural materials and quality of life the garments would bring to its user.

They were all built to last a lifetime and designed to feel that way.

Next.js 14, Framer Motion and Tailwind CSS were used to build this landing page, deployed on Vercel.

---

## Design System

### Typography

I have used Cormorant Garamond to create a more interested font than just using Inter for the headlines and titles and it balances out the other with a small italics for legibility and depth. I've also given myself an allowance for some extra line height to accommodate for the more condensed font.

### Color

The background colours chosen were warm white instead of an actual white. The secondary palette consists of the greens sage, earthy tone in linen and sandy browns which complement each other well. Deep charcoal used for any text rather than an actual black for a more toned down look.

### Motion

The spring physics engine has been applied to all the animations in the project as I have remove linear ease for any of the animations. Scroll reveal uses the 'whileInView' hook with "once: true". Any entrances are animated with an opacity of 0 to 1 and from y=8 to 0 and a small blur effect from 4px to 0.

The 'staggerChildren' animation has been used for the product grid to create a sequenced effect, also at a slight delay of 0.08.

I have used 'AnimatePresence' for the mobile nav and the reveal for the product grid.

---

## Sections

- **Navbar:** StickyheaderwithaCormorantGaramondlogo,linksinatypicalformatandashortbuttonontheright. Thenavbarisaddedbackground-filterandawoodeffectat50px ofscroll.
- **Hero:** Thisfull-heightsectonexplainsthebrandmessage: "Clothing thatoutlaststrends. Materials thatoutlastgenerations."Thisistwicedemphasisedandtheheroimageexplainseffectivelyhowwebuildthosesolutions. Parallax effect ontheimage.
- **Philosophy:** Asetoftwocardsfocusingo on ourcommitments : NATURALMATERIALSS,ETHICALPRODUCTION,LIFETIMEGUARANTEE . Theiconiscustomdesignedtoft the brandwitha hairline dividerto add somevisualseparation.
- **FeaturedCollection:** Averyunusual 2x2grid ofproducts. Theproductscontaina name for theitemsanda brief description. Onhoveron oneoftheproducts, theproduct is shownfrombehindwiththe'Addto Bag'button displayed.
- **ImpactNumbers:** Attypicalfashionstylethatconsistsofathoughtprovoking quotein theleftandtwo stackednumbersexplaininga factabouttheimpactourbrandhasonnaturein theright.
- **Process:** A4stepsto illustratehowwecreateourproduct's-FROMSOURCE:TOyou. Wheremajorityofthedetailsremainsecreti - theprocessisexplainedvisuallyviaphoto.
- **Testimonials:** Aseriesofthreestaggered cards withCormorantGaramonditalicizedblockquoteexplainshow customersfeltaboutthequalityoftheitemsandthe brand.
- **SustainabilityReport:** Forestimagewithacharcoaloversaythatexplains whatwehavedone. Itiswritteninasimplebuteffectivestyleto conveythe brand's dedication.
- **CTA:** Acenteredmessage withtwo clearcall-to-actionswhichpromoteimmediate actionandclarifiythe intention ofvisit. Free shippingat thebottomofthesite.
- **Footer:** Standard footer layout withlinks todifferentsectionsandtheB corp certification.

---

## Tech Stack

| Layer | Technology |
|--------------|-------------------|
| Framework | Next.js 14, TypeScript |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion |
| Fonts | Cormorant
