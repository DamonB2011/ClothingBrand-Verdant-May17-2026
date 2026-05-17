"use client";

import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring" as const, stiffness: 300, damping: 20 },
  },
};

const pillars = [
  {
    label: "Natural Materials",
    body: "GOTS-certified organic cotton, European flax linen, and Mongolian cashmere. Nothing synthetic. Nothing hidden from you.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.1" className="w-8 h-8" aria-hidden>
        <path d="M14 3C7.925 3 3 7.925 3 14s4.925 11 11 11 11-4.925 11-11S20.075 3 14 3z" />
        <path d="M14 8.5c-2 2-3 5-3 7.5" strokeLinecap="round" />
        <path d="M14 8.5c2 2 3 5 3 7.5" strokeLinecap="round" />
        <path d="M8 13h12" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Ethical Production",
    body: "Every artisan is paid 3x the local living wage. Small batches, never overproduced. A transparent supply chain you can trace end to end.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.1" className="w-8 h-8" aria-hidden>
        <circle cx="10" cy="9" r="3.5" />
        <path d="M3 22v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2" strokeLinecap="round" />
        <path d="M19 5a4 4 0 0 1 0 8" strokeLinecap="round" />
        <path d="M25 22v-1.5a4 4 0 0 0-3-3.86" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Lifetime Guarantee",
    body: "If it wears, we repair it free of charge. If it cannot be repaired, we replace it. No questions asked. Buy once. Wear forever.",
    icon: (
      <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.1" className="w-8 h-8" aria-hidden>
        <path d="M14 24s-9-4.5-9-11V7l9-3.5L23 7v6c0 6.5-9 11-9 11z" strokeLinejoin="round" />
        <path d="M10 13.5l2.5 2.5 5-5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="bg-verdant-cream py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="font-sans text-xs tracking-[0.35em] uppercase text-verdant-sage text-center mb-20"
        >
          Our Commitments
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-verdant-mist/35"
        >
          {pillars.map((pillar) => (
            <motion.div
              key={pillar.label}
              variants={itemVariants}
              className="flex flex-col items-start px-0 md:px-12 py-12 md:py-0 first:md:pl-0 last:md:pr-0"
            >
              <div className="text-verdant-sage mb-7">{pillar.icon}</div>
              <h3 className="font-serif text-2xl font-light text-verdant-charcoal mb-4">
                {pillar.label}
              </h3>
              <p className="font-sans text-sm font-light text-verdant-charcoal/55 leading-[1.8]">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
